import UpdateDirectionFormSection from '@presentation/sections/directions/UpdateDirectionFormSection';
import { useParams } from 'react-router-dom';

import styles from './updateDirectionPage.module.css';

function UpdateDirectionPage() {
  const params = useParams();
  const id = params.id as string;
  return (
    <div className={styles.updatePage}>
      <UpdateDirectionFormSection id={id}></UpdateDirectionFormSection>
    </div>
  );
}

export default UpdateDirectionPage;
