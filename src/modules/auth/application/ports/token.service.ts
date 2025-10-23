export interface TokenService {
  sign(payload: object): string;
  verify<T = any>(token: string): T;
}
