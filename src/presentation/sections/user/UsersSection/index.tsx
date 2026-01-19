import UsersTable from '@presentation/dummies/user/UsersTable';
import DeleteUserWidget from '@presentation/widgets/user/DeleteUserWidget';
import GetUsersWidget from '@presentation/widgets/user/GetUsersWidget';
import { useSearchParams } from 'react-router-dom';

function UserSection() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page');
  const search = searchParams.get('search');
  return (
    <div>
      <DeleteUserWidget>
        <GetUsersWidget page={page} search={search}>
          <UsersTable />
        </GetUsersWidget>
      </DeleteUserWidget>
    </div>
  );
}

export default UserSection;
