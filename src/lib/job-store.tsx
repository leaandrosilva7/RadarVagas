import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useCurrentUser } from "@/lib/current-user";
import {
  INITIAL_JOBS,
  INITIAL_RUNS,
  approveJob,
  createCollectedJobs,
  rejectJob,
  updateJobClassification,
  type Area,
  type CollectionRun,
  type Job,
  type OpportunityType,
} from "@/lib/jobs";

const JOBS_STORAGE_KEY = "infnet-demo-jobs-v1";
const RUNS_STORAGE_KEY = "infnet-demo-runs-v1";

interface JobStoreValue {
  jobs: Job[];
  runs: CollectionRun[];
  collecting: boolean;
  progress: number;
  startCollection: () => Promise<number>;
  approve: (id: string) => void;
  reject: (id: string, reason?: string) => boolean;
  updateClassification: (id: string, changes: { area?: Area; type?: OpportunityType }) => void;
}

const JobStoreContext = createContext<JobStoreValue | null>(null);

export function JobStoreProvider({ children }: { children: ReactNode }) {
  const user = useCurrentUser();
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [runs, setRuns] = useState<CollectionRun[]>(INITIAL_RUNS);
  const [hydrated, setHydrated] = useState(false);
  const [collecting, setCollecting] = useState(false);
  const [progress, setProgress] = useState(0);
  const collectingRef = useRef(false);

  useEffect(() => {
    try {
      const savedJobs = window.localStorage.getItem(JOBS_STORAGE_KEY);
      const savedRuns = window.localStorage.getItem(RUNS_STORAGE_KEY);
      if (savedJobs) {
        const parsed = JSON.parse(savedJobs) as Job[];
        if (Array.isArray(parsed) && parsed.length > 0) setJobs(parsed);
      }
      if (savedRuns) {
        const parsed = JSON.parse(savedRuns) as CollectionRun[];
        if (Array.isArray(parsed) && parsed.length > 0) setRuns(parsed);
      }
    } catch {
      window.localStorage.removeItem(JOBS_STORAGE_KEY);
      window.localStorage.removeItem(RUNS_STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(jobs));
    window.localStorage.setItem(RUNS_STORAGE_KEY, JSON.stringify(runs));
  }, [hydrated, jobs, runs]);

  const startCollection = useCallback(async () => {
    if (collectingRef.current) return 0;
    collectingRef.current = true;
    setCollecting(true);
    setProgress(12);

    const interval = window.setInterval(() => {
      setProgress((current) => Math.min(current + 13, 88));
    }, 190);

    return new Promise<number>((resolve) => {
      window.setTimeout(() => {
        window.clearInterval(interval);
        const now = new Date();
        const newJobs = createCollectedJobs(now);
        setJobs((current) => [...newJobs, ...current]);
        setRuns((current) => [
          {
            id: `coleta-${now.getTime()}`,
            source: "Gupy + LinkedIn",
            executedAt: now.toISOString(),
            found: newJobs.length,
            duration: "2 s",
            status: "concluída",
          },
          ...current,
        ]);
        setProgress(100);
        setCollecting(false);
        collectingRef.current = false;
        resolve(newJobs.length);
      }, 1800);
    });
  }, []);

  const value = useMemo<JobStoreValue>(
    () => ({
      jobs,
      runs,
      collecting,
      progress,
      startCollection,
      approve: (id) => {
        setJobs((current) => approveJob(current, id, user.name, new Date().toISOString()));
      },
      reject: (id, reason) => {
        setJobs((current) =>
          rejectJob(current, id, user.name, new Date().toISOString(), reason ?? ""),
        );
        return true;
      },
      updateClassification: (id, changes) => {
        setJobs((current) => updateJobClassification(current, id, changes));
      },
    }),
    [collecting, jobs, progress, runs, startCollection, user.name],
  );

  return <JobStoreContext.Provider value={value}>{children}</JobStoreContext.Provider>;
}

export function useJobStore(): JobStoreValue {
  const context = useContext(JobStoreContext);
  if (!context) throw new Error("useJobStore deve ser usado dentro de JobStoreProvider");
  return context;
}
