import useDeleteTour from '@business/services/tours/useDeleteTour';
import { DeleteTourContractProvider } from '@presentation/contracts/tours/DeleteTourContract';
import { FC, memo, ReactNode } from 'react';

type DeleteTourWidgetProps = {
  children: ReactNode;
};

const DeleteTourWidget: FC<DeleteTourWidgetProps> = ({ children }) => {
  const { loading, error, deleteTour } = useDeleteTour();

  return (
    <DeleteTourContractProvider error={error} loading={loading} deleteTour={deleteTour}>
      {children}
    </DeleteTourContractProvider>
  );
};

export default memo(DeleteTourWidget);
