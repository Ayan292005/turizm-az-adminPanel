import useGetRequestMe from '@business/services/requests/useGetRequestMe';
import { validateNumberParam } from '@business/utils/validateNumberParam';
import { GetMyRequestsContractProvider } from '@presentation/contracts/requests/GetMyRequestContract';
import { FC, memo, ReactNode } from 'react';

type GetMyRequestsWidgetProps = {
  children: ReactNode;
  page?: string | null;
  limit?: string | null;
  search?: string | null;
};

const GetMyRequestsWidget: FC<GetMyRequestsWidgetProps> = ({
  children,
  page = '1',
  limit = '15',
  search = '',
}) => {
  const validatedPage = validateNumberParam(page, 1);
  const validatedLimit = validateNumberParam(limit, 15);
  const { loading, me, error, refetch } = useGetRequestMe({
    page: validatedPage,
    limit: validatedLimit,
    search: search ? search : '',
  });
  console.log(validatedPage);

  return (
    <GetMyRequestsContractProvider me={me} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetMyRequestsContractProvider>
  );
};

export default memo(GetMyRequestsWidget);
