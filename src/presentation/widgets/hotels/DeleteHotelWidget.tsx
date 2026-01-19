import useDeleteHotel from '@business/services/hotels/useDeleteHotel';
import { DeleteHotelContractProvider } from '@presentation/contracts/hotels/DeleteHotelContract';
import { FC, memo, ReactNode } from 'react';

type DeleteHotelWidgetProps = {
  children: ReactNode;
};

const DeleteHotelWidget: FC<DeleteHotelWidgetProps> = ({ children }) => {
  const { loading, error, deleteHotel } = useDeleteHotel();

  return (
    <DeleteHotelContractProvider error={error} loading={loading} deleteHotel={deleteHotel}>
      {children}
    </DeleteHotelContractProvider>
  );
};

export default memo(DeleteHotelWidget);
