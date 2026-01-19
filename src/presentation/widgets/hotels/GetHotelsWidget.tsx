import useGetHotels from '@business/services/hotels/useGetHotels';
import { validateNumberParam } from '@business/utils/validateNumberParam';
import { GetHotelsContractProvider } from '@presentation/contracts/hotels/GetHotelsContract';
import { FC, memo, ReactNode } from 'react';

type GetHotelsWidgetProps = {
  children: ReactNode;
  page?: string | null;
  limit?: string | null;
  search?: string | null;
};

const GetHotelsWidget: FC<GetHotelsWidgetProps> = ({
  children,
  page = '1',
  limit = '15',
  search = '',
}) => {
  const validatedPage = validateNumberParam(page, 1);
  const validatedLimit = validateNumberParam(limit, 15);
  const { loading, hotels, error, refetch } = useGetHotels({
    page: validatedPage,
    limit: validatedLimit,
    search: search ? search : '',
  });
  console.log(validatedPage);

  return (
    <GetHotelsContractProvider hotels={hotels} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetHotelsContractProvider>
  );
};

export default memo(GetHotelsWidget);
