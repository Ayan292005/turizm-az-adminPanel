import ClientTable from '@presentation/dummies/clients/ClientTable';
import GetClientsWidget from '@presentation/widgets/clients/GetClientsWidget';
import { useSearchParams } from 'react-router-dom';

function ClientSection() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page');
  const search = searchParams.get('search');
  return (
    <div>
      <GetClientsWidget page={page} search={search}>
        <ClientTable />
      </GetClientsWidget>
    </div>
  );
}

export default ClientSection;
