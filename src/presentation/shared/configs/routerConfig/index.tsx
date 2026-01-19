import AuthorizedOnlyRoute from '@presentation/guards/AuthorizedOnlyRoute';
import UnAuthorizedOnlyRoute from '@presentation/guards/UnAuthorizedOnlyRoute';
import MainLayout from '@presentation/layouts/MainLayout/';
import { lazy, Suspense } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('@presentation/pages/HomePage.tsx'));

const LoginPage = lazy(() => import('@presentation/pages/auth/LoginPage.tsx'));
const DirectionsPage = lazy(() => import('@presentation/pages/directions/DirectionsPage'));
const CreateDirectionPage = lazy(
  () => import('@presentation/pages/directions/CreateDirectionPage'),
);
const UpdateDirectionPage = lazy(
  () => import('@presentation/pages/directions/UpdateDirectionPage'),
);

const UsersPage = lazy(() => import('@presentation/pages/user/UserPage'));
const CreateUserPage = lazy(() => import('@presentation/pages/user/CreateUserPage'));
const UpdateUserPage = lazy(() => import('@presentation/pages/user/UpdateUserPage'));
const PatchUserPage = lazy(() => import('@presentation/pages/user/PatchUserPage'));

const HotelsPage = lazy(() => import('@presentation/pages/hotels/GetHotelPage'));
const CreateHotelPage = lazy(() => import('@presentation/pages/hotels/CreateHotelPage'));
const UpdateHotelPage = lazy(() => import('@presentation/pages/hotels/UpdateHotelPage'));

const ToursPage = lazy(() => import('@presentation/pages/tours/GetTourPage'));
const CreateTourPage = lazy(() => import('@presentation/pages/tours/CreateTourPage'));
const UpdateTourPage = lazy(() => import('@presentation/pages/tours/UpdateTourPage'));

const ClientsPage = lazy(() => import('@presentation/pages/clients/GetClientsPage'));

const RequestsPage = lazy(() => import('@presentation/pages/requests/GetRequestPage'));
const MyRequestsPage = lazy(() => import('@presentation/pages/requests/GetMyRequestPage'));

export const routeConfig: RouteObject[] = [
  {
    path: '/auth/login',
    element: (
      <Suspense fallback={<> Loading...</>}>
        <UnAuthorizedOnlyRoute>
          <LoginPage />
        </UnAuthorizedOnlyRoute>
      </Suspense>
    ),
  },
  {
    path: '/',
    element: (
      <Suspense fallback={<> Loading...</>}>
        <MainLayout />
      </Suspense>
    ),
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <HomePage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/directions',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <DirectionsPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/directions/add',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <CreateDirectionPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/directions/:id/update',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <UpdateDirectionPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/users',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <UsersPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/users/add',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <CreateUserPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/users/:id/update',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <UpdateUserPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/users/:id/updatePassword',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <PatchUserPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/hotels',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <HotelsPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/hotels/add',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <CreateHotelPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/hotels/:id/update',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <UpdateHotelPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/tours',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <ToursPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/tours/add',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <CreateTourPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/tours/:slug/update',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <UpdateTourPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/clients',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <ClientsPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/requests',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <RequestsPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },
      {
        path: '/myrequests',
        element: (
          <Suspense fallback={<> Loading...</>}>
            <AuthorizedOnlyRoute>
              <MyRequestsPage />
            </AuthorizedOnlyRoute>
          </Suspense>
        ),
      },

    ],
  },
  {
    path: '*',
    // element: <Suspense fallback={<Fallback />}><NotFoundPage /></Suspense>,
  },
];
