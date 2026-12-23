import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout, AuthLayout, CustomerLayout } from '../layouts';
import { ROUTES } from './routePaths';

// Customer pages (8)
import HomePage from '../pages/customer/HomePage';
import MoviesPage from '../pages/customer/MoviesPage';
import MovieDetailsPage from '../pages/customer/MovieDetailsPage';
import SeatSelectionPage from '../pages/customer/SeatSelectionPage';
import CheckoutPage from '../pages/customer/CheckoutPage';
import BookingConfirmationPage from '../pages/customer/BookingConfirmationPage';
import AuthPage from '../pages/customer/AuthPage';
import MyBookingsPage from '../pages/customer/MyBookingsPage';

// Admin pages (6 core modules + 2 movie form sub-routes + Coming Soon settings)
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminMoviesPage from '../pages/admin/AdminMoviesPage';
import AdminAddMoviePage from '../pages/admin/AdminAddMoviePage';
import AdminEditMoviePage from '../pages/admin/AdminEditMoviePage';
import AdminCinemasPage from '../pages/admin/AdminCinemasPage';
import AdminShowtimesPage from '../pages/admin/AdminShowtimesPage';
import AdminBookingsPage from '../pages/admin/AdminBookingsPage';
import AdminCustomersPage from '../pages/admin/AdminCustomersPage';
import AdminSettingsPage from '../pages/admin/AdminSettingsPage';

import NotFoundPage from '../pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Customer Storefront Shell */}
      <Route element={<CustomerLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.MOVIES} element={<MoviesPage />} />
        <Route path={ROUTES.MOVIE_DETAILS} element={<MovieDetailsPage />} />
        <Route path={ROUTES.SEAT_SELECTION} element={<SeatSelectionPage />} />
        <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
        <Route path={ROUTES.BOOKING_CONFIRMATION} element={<BookingConfirmationPage />} />
        <Route path={ROUTES.MY_BOOKINGS} element={<MyBookingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Authentication Shell */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.AUTH} element={<AuthPage defaultMode="login" />} />
        <Route path={ROUTES.LOGIN} element={<AuthPage defaultMode="login" />} />
        <Route path={ROUTES.REGISTER} element={<AuthPage defaultMode="register" />} />
      </Route>

      {/* Admin Management Shell */}
      <Route element={<AdminLayout />}>
        <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboardPage />} />
        <Route path={ROUTES.ADMIN_MOVIES} element={<AdminMoviesPage />} />
        <Route path={ROUTES.ADMIN_MOVIE_NEW} element={<AdminAddMoviePage />} />
        <Route path={ROUTES.ADMIN_MOVIE_EDIT} element={<AdminEditMoviePage />} />
        <Route path={ROUTES.ADMIN_CINEMAS} element={<AdminCinemasPage />} />
        <Route path={ROUTES.ADMIN_SHOWTIMES} element={<AdminShowtimesPage />} />
        <Route path={ROUTES.ADMIN_BOOKINGS} element={<AdminBookingsPage />} />
        <Route path={ROUTES.ADMIN_CUSTOMERS} element={<AdminCustomersPage />} />
        <Route path={ROUTES.ADMIN_SETTINGS} element={<AdminSettingsPage />} />
        <Route path="/admin/*" element={<Navigate to={ROUTES.ADMIN_DASHBOARD} replace />} />
      </Route>
    </Routes>
  );
}
