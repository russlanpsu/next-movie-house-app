export const ROUTES = {
  //ADMIN: '/admin',
  DASHBOARD: '/dashboard',
  FAVORITES: '/favs',
  MOVIES: '/movies',
  PROFILE: '/profile',
  //LOGIN: '/login',
  //REGISTER: '/register'
} as const;

export type Route = typeof ROUTES[keyof typeof ROUTES];
//export type Route = keyof typeof ROUTES;

export const PROTECTED_ROUTES: Route[] = [
  ROUTES.FAVORITES,
  ROUTES.PROFILE
];

// Если нужны разные роли, можно сделать объект
/* export const ROUTE_PERMISSIONS = {
  '/admin': ['admin'],
  '/dashboard': ['user', 'admin'],
  // ...
} as const; */