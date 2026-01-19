import CreateTourSection from '@presentation/sections/tours/CreateTourSection';
import { memo } from 'react';

import styles from './CreateTourPage.module.css';

function CreateTourPage() {
  return (
    <div className={styles.createTourPage}>
      <CreateTourSection></CreateTourSection>
    </div>
  );
}

export default memo(CreateTourPage);
