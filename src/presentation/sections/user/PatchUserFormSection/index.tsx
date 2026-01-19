import PatchUserForm from '@presentation/dummies/user/PatchUserForm';
import PatchUserWidget from '@presentation/widgets/user/PatchUserWidget';
import { memo } from 'react';

type PatchUserSectionProps = {
  id: string;
};

function PatchUserSection({ id }: PatchUserSectionProps) {
  return (
    <div>
      <PatchUserWidget id={id}>
        <PatchUserForm />
      </PatchUserWidget>
    </div>
  );
}

export default memo(PatchUserSection);
