export interface AuthUser {
  id: string;
  email: string | null;
  name: string | null;
}

export interface AuthHelpers {
  getUser(): Promise<AuthUser | null>;
  createLoginUrl(origin?: string): string;
  createLogoutUrl(origin?: string): string;
  /** true while running on localhost / development artifacts */
  isDevelopmentContext?: boolean;
}
