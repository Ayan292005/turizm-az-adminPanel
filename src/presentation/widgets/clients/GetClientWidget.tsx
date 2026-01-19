import useGetClient from '@business/services/clients/useGetClient';
import { GetClientContractProvider } from '@presentation/contracts/clients/GetClientContract';
import { FC, memo, ReactNode } from 'react';

type GetClientWidgetProps = {
  children: ReactNode;
  id: string;
};

const GetClientWidget: FC<GetClientWidgetProps> = ({ children, id }) => {
  const { loading, client, error, refetch } = useGetClient(id);

  return (
    <GetClientContractProvider client={client} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetClientContractProvider>
  );
};

export default memo(GetClientWidget);
