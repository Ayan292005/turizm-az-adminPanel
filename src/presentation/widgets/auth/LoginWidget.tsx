import useLogin from '@business/services/auth/useLogin.ts';
import { LoginContractProvider } from '@presentation/contracts/auth/LoginContract.tsx';
import { FC, memo, ReactNode } from 'react';

type LoginWidgetProps = {
  children: ReactNode;
  redirectUrl?: string;
};

const LoginWidget: FC<LoginWidgetProps> = ({ children, redirectUrl = '/' }) => {
  const { loading, signIn, form, error } = useLogin(redirectUrl);

  return (
    <LoginContractProvider signIn={signIn} form={form} error={error} loading={loading}>
      {children}
    </LoginContractProvider>
  );
};

export default memo(LoginWidget);
