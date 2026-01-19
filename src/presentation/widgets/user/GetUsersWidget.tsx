import useGetUsers from '@business/services/user/useGetUsers';
import { validateNumberParam } from '@business/utils/validateNumberParam';
import { GetUsersContractProvider } from '@presentation/contracts/user/GetUsersContract';
import { FC, memo, ReactNode } from 'react';

type GetUsersWidgetProps = {
  children: ReactNode;
  page?: string | null;
  limit?: string | null;
  search?: string | null;
};

const GetUsersWidget: FC<GetUsersWidgetProps> = ({
  children,
  page = '1',
  limit = '15',
  search = '',
}) => {
  const validatedPage = validateNumberParam(page, 1);
  const validatedLimit = validateNumberParam(limit, 15);
  const { loading, users, error, refetch } = useGetUsers({
    page: validatedPage,
    limit: validatedLimit,
    search: search ? search : '',
  });
  console.log(validatedPage);

  return (
    <GetUsersContractProvider users={users} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetUsersContractProvider>
  );
};

export default memo(GetUsersWidget);
