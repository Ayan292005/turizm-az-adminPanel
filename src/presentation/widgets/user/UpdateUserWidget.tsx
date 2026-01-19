import useGetUser from '@business/services/user/useGetUser';
import useUpdateUser from '@business/services/user/useUpdateUser';
import { UpdateUserContractProvider } from '@presentation/contracts/user/UpdateUserContract';
import { FC, memo, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type UpdateUserWidgetProps = {
  children: ReactNode;
  id: string;
};

const UpdateUserWidget: FC<UpdateUserWidgetProps> = ({ children, id }) => {
  const { loading, error, form, updateUser } = useUpdateUser(id);
  const { loading: userLoading, error: userError, user } = useGetUser(id);
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      const directionsIds: string[] = [];
      if (Array.isArray(user.directions)) {
        user.directions.forEach(direction => {
          directionsIds.push(direction.id);
        });
      }
      // const directionsIds: string[] = [];
      // user.directions.forEach(direction => {
      //   directionsIds.push(direction.id);
      // });
      form.setValue('fullName', user.fullName);
      form.setValue('email', user.email);
      form.setValue('phoneNumber', user.phoneNumber);
      form.setValue('directions', directionsIds);
    }
  }, [user, form]);
  if (userLoading) return <div>loading...</div>;
  if (userError) navigate('/users');

  return (
    <UpdateUserContractProvider form={form} error={error} loading={loading} updateUser={updateUser}>
      {children}
    </UpdateUserContractProvider>
  );
};

export default memo(UpdateUserWidget);
