import useLogout from '@business/services/auth/useLogout';
import { LogOutContractProvider } from '@presentation/contracts/auth/LogoutContract';
import { FC, memo, ReactNode } from 'react';

type LogOutWidgetProps = {
  children: ReactNode;
  redirectUrl?: string;
};

const LogOutWidget: FC<LogOutWidgetProps> = ({ children, redirectUrl = '/' }) => {
  const { loading, signOut } = useLogout(redirectUrl);

  return (
    <LogOutContractProvider signOut={signOut} loading={loading}>
      {children}
    </LogOutContractProvider>
  );
};

export default memo(LogOutWidget);
