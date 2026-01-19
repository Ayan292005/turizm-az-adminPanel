import UpdateUserFormSection from '@presentation/sections/user/UpdateUserFormSection';
import { useParams } from 'react-router-dom';

import styles from './UpdateUserPage.module.css';

function UpdateUserPage() {
  const params = useParams();
  const id = params.id as string;
  return (
    <div className={styles.updatePage}>
      <UpdateUserFormSection id={id}></UpdateUserFormSection>
    </div>
  );
}

export default UpdateUserPage;
