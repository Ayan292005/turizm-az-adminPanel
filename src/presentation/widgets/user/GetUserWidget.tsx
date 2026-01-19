import useGetUser from '@business/services/user/useGetUser';
import { GetUserContractProvider } from '@presentation/contracts/user/GetUserContract';
import { FC, memo, ReactNode } from 'react';

type GetUserWidgetProps = {
  children: ReactNode;
  id: string;
};

const GetUserWidget: FC<GetUserWidgetProps> = ({ children, id }) => {
  const { loading, user, error, refetch } = useGetUser(id);

  return (
    <GetUserContractProvider user={user} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetUserContractProvider>
  );
};

export default memo(GetUserWidget);
