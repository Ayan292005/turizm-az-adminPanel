
import useGetRequests from '@business/services/requests/useGetRequests';
import { validateNumberParam } from '@business/utils/validateNumberParam';
import { GetRequestsContractProvider } from '@presentation/contracts/requests/GetRequestsContract';
import { FC, memo, ReactNode } from 'react';

type GetRequestsWidgetProps = {
  children: ReactNode;
  page?: string | null;
  limit?: string | null;
  search?: string | null;
};

const GetRequestsWidget: FC<GetRequestsWidgetProps> = ({
  children,
  page = '1',
  limit = '15',
  search = '',
}) => {
  const validatedPage = validateNumberParam(page, 1);
  const validatedLimit = validateNumberParam(limit, 15);
  const { loading, requests, error, refetch } = useGetRequests({
    page: validatedPage,
    limit: validatedLimit,
    search: search ? search : '',
  });
  console.log(validatedPage);

  return (
    <GetRequestsContractProvider requests={requests} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetRequestsContractProvider>
  );
};

export default memo(GetRequestsWidget);
