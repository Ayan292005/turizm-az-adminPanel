import UpdateTourSection from '@presentation/sections/tours/UpdateTourSection';
import { useParams } from 'react-router-dom';

import styles from './UpdateTourPage.module.css';

function UpdateTourPage() {
  const params = useParams();
  const slug = params.slug as string;
  return (
    <div className={styles.updateTourPage}>
      <UpdateTourSection slug={slug}></UpdateTourSection>
    </div>
  );
}

export default UpdateTourPage;
