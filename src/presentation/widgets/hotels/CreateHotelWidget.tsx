import useCreateHotel from '@business/services/hotels/useCreateHotel';
import { MutateHotelContractProvider } from '@presentation/contracts/hotels/MutateHotelContract';
import { FC, memo, ReactNode } from 'react';

type CreateHotelWidgetProps = {
  children: ReactNode;
};

const CreateHotelWidget: FC<CreateHotelWidgetProps> = ({ children }) => {
  const { loading, error, createHotel, form } = useCreateHotel();

  return (
    <MutateHotelContractProvider
      form={form}
      error={error}
      loading={loading}
      mutateHotel={createHotel}
    >
      {children}
    </MutateHotelContractProvider>
  );
};

export default memo(CreateHotelWidget);
