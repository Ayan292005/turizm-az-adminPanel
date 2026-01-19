import TourForm from '@presentation/dummies/tours/TourForm';
import GetDirectionsWidget from '@presentation/widgets/directions/GetDirectionsWidget';
import GetHotelsWidget from '@presentation/widgets/hotels/GetHotelsWidget';
import CreateTourWidget from '@presentation/widgets/tours/CreateTourWidget';
import UploadWidget from '@presentation/widgets/UploadWidget';
import { memo } from 'react';

function TourFormSection() {
  return (
    <div>

      <GetHotelsWidget>
        <GetDirectionsWidget>
          <UploadWidget>
            <CreateTourWidget>
              <TourForm />
            </CreateTourWidget>
          </UploadWidget>
        </GetDirectionsWidget>
      </GetHotelsWidget>

    </div>
  );
}

export default memo(TourFormSection);
