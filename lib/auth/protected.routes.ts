export const ROUTES = {
  DASHBOARD: '/dashboard',
  ACTORS: '/actors',
  MOVIES: '/movies',
  FAVORITES: '/favs',  
  PROFILE: '/profile',
} as const;

export type Route = typeof ROUTES[keyof typeof ROUTES];
//export type Route = keyof typeof ROUTES;

export const PROTECTED_ROUTES: Route[] = [
  ROUTES.FAVORITES,
  ROUTES.PROFILE
];

export const ROUTE_LABELS: Record<Route, string> = {
  [ROUTES.DASHBOARD]: "Дашборд",
  [ROUTES.MOVIES]: "Фильмы",
  [ROUTES.ACTORS]: "Актёры",
  [ROUTES.FAVORITES]: "Избранное",  
  [ROUTES.PROFILE]: "Профиль",
}

// Если нужны разные роли, можно сделать объект
/* export const ROUTE_PERMISSIONS = {
  '/admin': ['admin'],
  '/dashboard': ['user', 'admin'],
  // ...
} as const; */