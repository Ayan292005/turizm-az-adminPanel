import UpdateUserForm from '@presentation/dummies/user/UpdateUserForm';
import GetDirectionsWidget from '@presentation/widgets/directions/GetDirectionsWidget';
import UpdateUserWidget from '@presentation/widgets/user/UpdateUserWidget';
import { memo } from 'react';

type UpdateUserSectionProps = {
  id: string;
};

function UpdateUserSection({ id }: UpdateUserSectionProps) {
  return (
    <div>
      <GetDirectionsWidget>
        <UpdateUserWidget id={id}>
          <UpdateUserForm />
        </UpdateUserWidget>
      </GetDirectionsWidget>
    </div>
  );
}

export default memo(UpdateUserSection);
