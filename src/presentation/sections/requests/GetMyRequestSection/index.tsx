
import MyRequestTable from '@presentation/dummies/requests/myRequestTable';
import GetMyRequestsWidget from '@presentation/widgets/requests/GetMyRequestsWidget';
import { useSearchParams } from 'react-router-dom';

function MyRequestSection() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page');
  const search = searchParams.get('search');
  return (
    <div>
      <GetMyRequestsWidget page={page} search={search}>
      <MyRequestTable />
      </GetMyRequestsWidget>
    </div>
  );
}

export default MyRequestSection;
