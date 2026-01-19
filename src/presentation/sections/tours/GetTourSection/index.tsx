import TourTable from '@presentation/dummies/tours/TourTable';
import DeleteTourWidget from '@presentation/widgets/tours/DeleteTourWidget';
import GetToursWidget from '@presentation/widgets/tours/GetToursWidget';
import { useSearchParams } from 'react-router-dom';

function TourSection() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page');
  const search = searchParams.get('search');
  return (
    <div>
      <DeleteTourWidget>
        <GetToursWidget page={page} search={search}>
          <TourTable />
        </GetToursWidget>
      </DeleteTourWidget>
    </div>
  );
}

export default TourSection;
