import { describe, expect, it } from "vitest";
import {
  INITIAL_JOBS,
  approveJob,
  createCollectedJobs,
  filterJobs,
  rejectJob,
  updateJobClassification,
} from "@/lib/jobs";

describe("Regras de gestão de vagas", () => {
  it("aplica a aprovação com autoria e data da decisão", () => {
    const at = "2026-12-03T20:00:00.000Z";
    const result = approveJob(INITIAL_JOBS, "vaga-001", "Ana Curi", at);

    expect(result[0]?.status).toBe("aprovada");
    expect(result[0]?.decision).toEqual({ by: "Ana Curi", at, reason: null });
  });

  it("rejeita uma vaga sem informar o motivo (campo opcional)", () => {
    const at = "2026-12-03T20:00:00.000Z";
    const result = rejectJob(INITIAL_JOBS, "vaga-001", "AK", at, "   ");

    expect(result[0]?.status).toBe("rejeitada");
    expect(result[0]?.decision).toEqual({ by: "AK", at, reason: null });
  });

  it("registra o motivo quando informado ao rejeitar", () => {
    const result = rejectJob(
      INITIAL_JOBS,
      "vaga-001",
      "AK",
      "2026-12-03T20:00:00.000Z",
      "  Requisitos incompatíveis.  ",
    );

    expect(result[0]?.status).toBe("rejeitada");
    expect(result[0]?.decision?.reason).toBe("Requisitos incompatíveis.");
  });

  it("altera área e tipo sem apagar o histórico da vaga", () => {
    const result = updateJobClassification(INITIAL_JOBS, "vaga-004", {
      area: "Dados",
      type: "Trainee",
    });

    expect(result[3]?.area).toBe("Dados");
    expect(result[3]?.type).toBe("Trainee");
    expect(result[3]?.decision?.by).toBe("Ana Curi");
  });

  it("combina filtros de área, tipo, fonte e status", () => {
    const result = filterJobs(INITIAL_JOBS, {
      area: "Tecnologia",
      type: "Estágio",
      source: "Gupy",
      status: "aguardando",
    });

    expect(result.map((job) => job.id)).toEqual(["vaga-001"]);
  });

  it("mantém vagas rejeitadas no histórico geral", () => {
    const result = filterJobs(INITIAL_JOBS, { status: "rejeitada" });

    expect(result).toHaveLength(2);
    expect(result.every((job) => job.status === "rejeitada")).toBe(true);
  });

  it("adiciona três vagas pendentes em cada coleta", () => {
    const result = createCollectedJobs(new Date("2026-12-03T20:00:00.000Z"));

    expect(result).toHaveLength(3);
    expect(result.every((job) => job.status === "aguardando")).toBe(true);
    expect(new Set(result.map((job) => job.id)).size).toBe(3);
  });
});
