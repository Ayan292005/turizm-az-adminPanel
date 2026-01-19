import useGetClients from '@business/services/clients/useGetClients';
import { validateNumberParam } from '@business/utils/validateNumberParam';
import { GetClientsContractProvider } from '@presentation/contracts/clients/GetClientsContract';
import { FC, memo, ReactNode } from 'react';

type GetClientsWidgetProps = {
  children: ReactNode;
  page?: string | null;
  limit?: string | null;
  search?: string | null;
};

const GetClientsWidget: FC<GetClientsWidgetProps> = ({
  children,
  page = '1',
  limit = '15',
  search = '',
}) => {
  const validatedPage = validateNumberParam(page, 1);
  const validatedLimit = validateNumberParam(limit, 15);
  const { loading, clients, error, refetch } = useGetClients({
    page: validatedPage,
    limit: validatedLimit,
    search: search ? search : '',
  });
  console.log(validatedPage);

  return (
    <GetClientsContractProvider clients={clients} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetClientsContractProvider>
  );
};

export default memo(GetClientsWidget);
