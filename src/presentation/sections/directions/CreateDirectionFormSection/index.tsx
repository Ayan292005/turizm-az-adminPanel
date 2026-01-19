import DirectionForm from '@presentation/dummies/directions/DirectionForm';
import CreateDirectionWidget from '@presentation/widgets/directions/CreateDirectionWidget';
import UploadWidget from '@presentation/widgets/UploadWidget';
import { memo } from 'react';

function DirectionFormSection() {
  return (
    <div>
      <UploadWidget>
        <CreateDirectionWidget>
          <DirectionForm />
        </CreateDirectionWidget>
      </UploadWidget>
    </div>
  );
}

export default memo(DirectionFormSection);
