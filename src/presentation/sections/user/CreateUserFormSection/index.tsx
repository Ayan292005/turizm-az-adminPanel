import UserForm from '@presentation/dummies/user/UserForm';
import GetDirectionsWidget from '@presentation/widgets/directions/GetDirectionsWidget';
import CreateUserWidget from '@presentation/widgets/user/CreateUserWidget';
import { memo } from 'react';

function UserFormSection() {
  return (
    <div>
      <GetDirectionsWidget>
        <CreateUserWidget>
          <UserForm />
        </CreateUserWidget>
      </GetDirectionsWidget>
    </div>
  );
}

export default memo(UserFormSection);
