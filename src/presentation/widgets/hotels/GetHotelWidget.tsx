import useGetHotel from '@business/services/hotels/useGetHotel';
import { GetHotelContractProvider } from '@presentation/contracts/hotels/GetHotelContract';
import { FC, memo, ReactNode } from 'react';

type GetHotelWidgetProps = {
  children: ReactNode;
  id: string;
};

const GetHotelWidget: FC<GetHotelWidgetProps> = ({ children, id }) => {
  const { loading, hotel, error, refetch } = useGetHotel(id);

  return (
    <GetHotelContractProvider hotel={hotel} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetHotelContractProvider>
  );
};

export default memo(GetHotelWidget);
