import useGetMe from '@business/services/user/useGetMe.ts';
import { RoleEnum } from '@infrastructure/enums/RoleEnum.ts';
// import TurboSpinnerSvg from '@presentation/shared/icons/tube-spinner.svg?react';
import { FC, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

type RoleOnlyRouteProps = {
  roles: RoleEnum[];
  children: ReactNode;
};

const RoleOnlyRoute: FC<RoleOnlyRouteProps> = ({ roles, children }) => {
  const { loading, me, error } = useGetMe();

  if (loading)
    return (
      <div className="h-[100dvh] flex items-center justify-center">
        {/* <TurboSpinnerSvg className="w-[45vw] h-[45dvh] mx-auto" /> */}
        loading...
      </div>
    );

  if (!me || error) return <Navigate to="/auth/login" replace />;

  const userRoles = me?.roles || [];

  if (!roles.some(role => userRoles.includes(role))) return <Navigate to="/auth/login" replace />;

  return <>{children}</>;
};

export default RoleOnlyRoute;
