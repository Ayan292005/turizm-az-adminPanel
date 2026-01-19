import useGetMe from '@business/services/user/useGetMe';
// import TurboSpinnerSvg from '@presentation/shared/icons/tube-spinner.svg?react';
import { FC, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

type AuthorizedOnlyRouteProps = {
  children: ReactNode;
};

const AuthorizedOnlyRoute: FC<AuthorizedOnlyRouteProps> = ({ children }) => {
  const { loading, me, error } = useGetMe();

  if (loading)
    return (
      <div className="h-[100dvh] flex items-center justify-center">
        {/* <TurboSpinnerSvg className="w-[45vw] h-[45dvh] mx-auto" /> */}
        loading...
      </div>
    );

  if (!me || error) return <Navigate to="/auth/login" replace />;

  return <> {children}</>;
};

export default AuthorizedOnlyRoute;
