
import RequestTable from '@presentation/dummies/requests/RequestTable';
import GetRequestsWidget from '@presentation/widgets/requests/GetRequestsWidget';
import { useSearchParams } from 'react-router-dom';

function RequestSection() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page');
  const search = searchParams.get('search');
  return (
    <div>
        <GetRequestsWidget page={page} search={search}>
          <RequestTable />
        </GetRequestsWidget>
    </div>
  );
}

export default RequestSection;
