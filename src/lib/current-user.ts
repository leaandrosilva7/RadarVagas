export interface CurrentUser {
  name: string;
  email: string;
  initials: string;
}

/**
 * A autenticação é feita pelo IAP (Identity-Aware Proxy) na frente da aplicação:
 * quem chega aqui já foi autenticado e autorizado. Não há tela de login nem logout.
 *
 * Por enquanto o usuário é um valor fixo. Na integração com o IAP, o servidor deve
 * validar o JWT do cabeçalho `x-goog-iap-jwt-assertion` e ler o e-mail de
 * `x-goog-authenticated-user-email`; basta devolver esse usuário a partir daqui.
 */
const CURRENT_USER: CurrentUser = {
  name: "Equipe Carreiras",
  email: "carreiras@infnet.edu.br",
  initials: "EC",
};

export function useCurrentUser(): CurrentUser {
  return CURRENT_USER;
}
