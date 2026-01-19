import useGetDirection from '@business/services/directions/useGetDirection';
import useUpdateDirection from '@business/services/directions/useUpdateDirection';
import { MutateDirectionContractProvider } from '@presentation/contracts/directions/MutateDirectionContract';
import { FC, memo, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type UpdateDirectionWidgetProps = {
  children: ReactNode;
  id: string;
};

const UpdateDirectionWidget: FC<UpdateDirectionWidgetProps> = ({ children, id }) => {
  const { loading, error, form, updateDirection } = useUpdateDirection(id);
  const { loading: directionLoading, error: directionError, direction } = useGetDirection(id);
  const navigate = useNavigate();
  useEffect(() => {
    if (direction) {
      form.setValue('name', direction.name);
      form.setValue('image', direction.image);
    }
  }, [direction, form]);
  if (directionLoading) return <div>loading...</div>;
  if (directionError) navigate('/directions');

  return (
    <MutateDirectionContractProvider
      form={form}
      error={error}
      loading={loading}
      mutateDirection={updateDirection}
    >
      {children}
    </MutateDirectionContractProvider>
  );
};

export default memo(UpdateDirectionWidget);
