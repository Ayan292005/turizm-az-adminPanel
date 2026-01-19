import usePatchUser from '@business/services/user/usePatchUser';
import { PatchUserContractProvider } from '@presentation/contracts/user/PatchUserContract';
import { FC, memo, ReactNode } from 'react';

type PatchUserWidgetProps = {
  children: ReactNode;
  id: string;
};

const PatchUserWidget: FC<PatchUserWidgetProps> = ({ children, id }) => {
  const { loading, error, form, patchUser } = usePatchUser(id);

  return (
    <PatchUserContractProvider form={form} error={error} loading={loading} patchUser={patchUser}>
      {children}
    </PatchUserContractProvider>
  );
};

export default memo(PatchUserWidget);
