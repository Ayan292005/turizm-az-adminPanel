import useCreateTour from '@business/services/tours/useCreateTour';
import { MutateTourContractProvider } from '@presentation/contracts/tours/MutateTourContract';
import { FC, memo, ReactNode } from 'react';

type CreateTourWidgetProps = {
  children: ReactNode;
};

const CreateTourWidget: FC<CreateTourWidgetProps> = ({ children }) => {
  const { loading, error, createTour, form } = useCreateTour();

  return (
    <MutateTourContractProvider form={form} error={error} loading={loading} mutateTour={createTour}>
      {children}
    </MutateTourContractProvider>
  );
};

export default memo(CreateTourWidget);
