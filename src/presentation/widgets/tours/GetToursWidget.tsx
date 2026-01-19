import useGetTours from '@business/services/tours/useGetTours';
import { validateNumberParam } from '@business/utils/validateNumberParam';
import { GetToursContractProvider } from '@presentation/contracts/tours/GetToursContract';
import { FC, memo, ReactNode } from 'react';

type GetToursWidgetProps = {
  children: ReactNode;
  page?: string | null;
  limit?: string | null;
  search?: string | null;
};

const GetToursWidget: FC<GetToursWidgetProps> = ({
  children,
  page = '1',
  limit = '15',
  search = '',
}) => {
  const validatedPage = validateNumberParam(page, 1);
  const validatedLimit = validateNumberParam(limit, 15);
  const { loading, tours, error, refetch } = useGetTours({
    page: validatedPage,
    limit: validatedLimit,
    search: search ? search : '',
  });
  console.log(validatedPage);

  return (
    <GetToursContractProvider tours={tours} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetToursContractProvider>
  );
};

export default memo(GetToursWidget);
