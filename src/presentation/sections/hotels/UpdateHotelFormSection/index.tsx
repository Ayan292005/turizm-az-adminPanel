import HotelForm from '@presentation/dummies/hotels/HotelForm';
import UpdateHotelWidget from '@presentation/widgets/hotels/UpdateHotelWidget';
import UploadWidget from '@presentation/widgets/UploadWidget';
import { memo } from 'react';

type UpdateHotelSectionProps = {
  id: string;
};

function UpdateHotelSection({ id }: UpdateHotelSectionProps) {
  return (
    <div>
      <UploadWidget>
        <UpdateHotelWidget id={id}>
          <HotelForm />
        </UpdateHotelWidget>
      </UploadWidget>
    </div>
  );
}

export default memo(UpdateHotelSection);
