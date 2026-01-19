import PatchUserFormSection from '@presentation/sections/user/PatchUserFormSection';
import { useParams } from 'react-router-dom';

import styles from './PatchUserPage.module.css';

function PatchUserPage() {
  const params = useParams();
  const id = params.id as string;
  return (
    <div className={styles.patchPage}>
      <PatchUserFormSection id={id}></PatchUserFormSection>
    </div>
  );
}

export default PatchUserPage;
