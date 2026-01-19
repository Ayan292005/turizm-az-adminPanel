import useGetTour from '@business/services/tours/useGetTour';
import { GetTourContractProvider } from '@presentation/contracts/tours/GetTourContract';
import { FC, memo, ReactNode } from 'react';

type GetTourWidgetProps = {
  children: ReactNode;
  slug: string;
};

const GetTourWidget: FC<GetTourWidgetProps> = ({ children, slug }) => {
  const { loading, tour, error, refetch } = useGetTour(slug);

  return (
    <GetTourContractProvider tour={tour} error={error} loading={loading} refetch={refetch}>
      {children}
    </GetTourContractProvider>
  );
};

export default memo(GetTourWidget);
