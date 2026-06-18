export interface SessionPayload {
  sub: string;
  iat?: number;
  exp?: number;
}

export interface LoginResponseUser {
    id: string
    name: string | null
    email: string | null
}