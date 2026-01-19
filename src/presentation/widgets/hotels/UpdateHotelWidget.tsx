import useGetHotel from '@business/services/hotels/useGetHotel';
import useUpdateHotel from '@business/services/hotels/useUpdateHotel';
import { MutateHotelContractProvider } from '@presentation/contracts/hotels/MutateHotelContract';
import { FC, memo, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type UpdateHotelWidgetProps = {
  children: ReactNode;
  id: string;
};

const UpdateHotelWidget: FC<UpdateHotelWidgetProps> = ({ children, id }) => {
  const { loading, error, form, updateHotel } = useUpdateHotel(id);
  const { loading: hotelLoading, error: hotelError, hotel } = useGetHotel(id);
  const navigate = useNavigate();
  useEffect(() => {
    if (hotel) {
      form.setValue('hotelName', hotel.hotelName);
      form.setValue('stars', hotel.stars);
      form.setValue('address', hotel.address);
      form.setValue('city', hotel.city);
      form.setValue('country', hotel.country);
      form.setValue('primaryImage', hotel.primaryImage);
      form.setValue('hotelImages', hotel.hotelImages);
      form.setValue('hotelDescriptionAz', hotel.hotelDescriptionAz);
      form.setValue('hotelDescriptionEn', hotel.hotelDescriptionEn);
      form.setValue('hotelDescriptionRu', hotel.hotelDescriptionRu);
    }
  }, [hotel, form]);
  if (hotelLoading) return <div>loading...</div>;
  if (hotelError) navigate('/hotels');

  return (
    <MutateHotelContractProvider
      form={form}
      error={error}
      loading={loading}
      mutateHotel={updateHotel}
    >
      {children}
    </MutateHotelContractProvider>
  );
};

export default memo(UpdateHotelWidget);
