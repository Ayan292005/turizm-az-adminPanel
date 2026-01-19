import TourForm from '@presentation/dummies/tours/TourForm';
import GetDirectionsWidget from '@presentation/widgets/directions/GetDirectionsWidget';
import GetHotelsWidget from '@presentation/widgets/hotels/GetHotelsWidget';
import UpdateTourWidget from '@presentation/widgets/tours/UpdateTourWidget';
import UploadWidget from '@presentation/widgets/UploadWidget';
import { memo } from 'react';

type UpdateTourSectionProps = {
  slug: string;
};

function UpdateTourSection({ slug }: UpdateTourSectionProps) {
  return (
    <div>
      <GetHotelsWidget>
        <GetDirectionsWidget>
          <UploadWidget>
            <UpdateTourWidget slug={slug}>
              <TourForm />
            </UpdateTourWidget>
          </UploadWidget>
        </GetDirectionsWidget>
      </GetHotelsWidget>
    </div>
  );
}

export default memo(UpdateTourSection);
