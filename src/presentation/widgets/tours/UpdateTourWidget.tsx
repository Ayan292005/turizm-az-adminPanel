import useGetTour from '@business/services/tours/useGetTour';
import useUpdateTour from '@business/services/tours/useUpdateTour';
import { MutateTourContractProvider } from '@presentation/contracts/tours/MutateTourContract';
import { FC, memo, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { MutateTourHotelDto } from '@infrastructure/dtos/hotels/MutateTourHotelDto';

type UpdateTourWidgetProps = {
  children: ReactNode;
  slug: string;
};

const UpdateTourWidget: FC<UpdateTourWidgetProps> = ({ children, slug }) => {
  const { loading, error, form, updateTour } = useUpdateTour(slug);
  const { loading: tourLoading, error: tourError, tour } = useGetTour(slug);
  const navigate = useNavigate();
  useEffect(() => {
    if (tour) {
      const tourHotels:MutateTourHotelDto[]=tour.tourHotels.map(tourHotel=>(
        {
          price:tourHotel.price,
          currency:tourHotel.currency,
          isBreakfastIncluded:tourHotel.isBreakfastIncluded,
          roomType:tourHotel.roomType,
          additionalInfo:tourHotel.additionalInfo,
          hotelId:tourHotel.hotel.id

        }
      ))
      form.setValue('duration', tour.duration);
      form.setValue('currency', tour.currency);
      form.setValue('startDate', dayjs(new Date(tour.startDate)));
      form.setValue('endDate', dayjs(new Date(tour.endDate)));
      form.setValue('city', tour.city);
      form.setValue('country', tour.country);
      form.setValue('tourPrimaryImage', tour.tourPrimaryImage);
      form.setValue('tourImages', tour.tourImages);
      form.setValue('includedServicesAz', tour.includedServicesAz);
      form.setValue('includedServicesEn', tour.includedServicesEn);
      form.setValue('includedServicesRu', tour.includedServicesRu);
      form.setValue('isAirTicketIncluded', tour.isAirTicketIncluded);
      form.setValue('isHot', tour.isHot);
      form.setValue('price', tour.price);
      form.setValue('tagsAz', tour.tagsAz);
      form.setValue('tagsEn', tour.tagsEn);
      form.setValue('tagsRu', tour.tagsRu);
      form.setValue('tourHotels', tourHotels);
      form.setValue('tourMap', tour.tourMap);
      form.setValue('tourType', tour.tourType);
      form.setValue('descriptionAz', tour.descriptionAz);
      form.setValue('descriptionEn', tour.descriptionEn);
      form.setValue('descriptionRu', tour.descriptionRu);
      form.setValue('tourNameAz', tour.tourNameAz);
      form.setValue('tourNameEn', tour.tourNameEn);
      form.setValue('tourNameRu', tour.tourNameRu);
      console.log(tour);
      
      form.setValue("directionId",tour.direction.id)
    }
  }, [tour, form]);
  if (tourLoading) return <div>loading...</div>;
  if (tourError) navigate('/tours');

  return (
    <MutateTourContractProvider form={form} error={error} loading={loading} mutateTour={updateTour}>
      {children}
    </MutateTourContractProvider>
  );
};

export default memo(UpdateTourWidget);
