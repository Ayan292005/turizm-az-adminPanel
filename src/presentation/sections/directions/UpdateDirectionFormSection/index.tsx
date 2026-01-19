import DirectionForm from '@presentation/dummies/directions/DirectionForm';
import UpdateDirectionWidget from '@presentation/widgets/directions/UpdateDirectionWidget';
import UploadWidget from '@presentation/widgets/UploadWidget';
import  { memo } from 'react';

type UpdateDirectionSectionProps = {
  id: string;
};

function UpdateDirectionSection({ id }: UpdateDirectionSectionProps) {
  return (
    <div>
      <UploadWidget>
        <UpdateDirectionWidget id={id}>
          <DirectionForm />
        </UpdateDirectionWidget>
      </UploadWidget>
    </div>
  );
}

export default memo(UpdateDirectionSection);
