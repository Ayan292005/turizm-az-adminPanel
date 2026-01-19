import HotelForm from '@presentation/dummies/hotels/HotelForm';
import CreateHotelWidget from '@presentation/widgets/hotels/CreateHotelWidget';
import UploadWidget from '@presentation/widgets/UploadWidget';
import { memo } from 'react';

function HotelFormSection() {
  return (
    <div>
      <UploadWidget>
        <CreateHotelWidget>
          <HotelForm />
        </CreateHotelWidget>
      </UploadWidget>
    </div>
  );
}

export default memo(HotelFormSection);
