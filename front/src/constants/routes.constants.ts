export const ROUTES = {
  ROOT: '/',
  LOGIN: '/login',
  MAP: '/map',
} as const;

export type RouteKey = keyof typeof ROUTES;
