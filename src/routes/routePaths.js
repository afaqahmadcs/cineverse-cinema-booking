/**
 * Centralized route path constants for CineVerse.
 * Covers all 8 customer pages, 6 core admin modules,
 * movie add/edit sub-routes, and the Coming Soon admin settings route.
 */
export const ROUTES = {
  // Customer routes (8 pages)
  HOME: '/',
  MOVIES: '/movies',
  MOVIE_DETAILS: '/movies/:slug',
  SEAT_SELECTION: '/movies/:slug/seats',
  CHECKOUT: '/checkout',
  BOOKING_CONFIRMATION: '/booking/confirmation/:bookingId',
  AUTH: '/auth',
  LOGIN: '/login',
  REGISTER: '/register',
  MY_BOOKINGS: '/my-bookings',

  // Admin routes (6 core modules + 2 movie form routes + settings placeholder)
  ADMIN_DASHBOARD: '/admin',
  ADMIN_MOVIES: '/admin/movies',
  ADMIN_MOVIE_NEW: '/admin/movies/new',
  ADMIN_MOVIE_EDIT: '/admin/movies/:id/edit',
  ADMIN_CINEMAS: '/admin/cinemas',
  ADMIN_SHOWTIMES: '/admin/showtimes',
  ADMIN_BOOKINGS: '/admin/bookings',
  ADMIN_CUSTOMERS: '/admin/customers',
  ADMIN_SETTINGS: '/admin/settings',
};

export const buildMovieDetailsPath = (slug) => `/movies/${slug}`;
export const buildSeatSelectionPath = (slug) => `/movies/${slug}/seats`;
export const buildBookingConfirmationPath = (bookingId) => `/booking/confirmation/${bookingId}`;
export const buildAdminMovieEditPath = (id) => `/admin/movies/${id}/edit`;
