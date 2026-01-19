
import { memo } from 'react';

import styles from './GetMyRequestPage.module.css';

import MyRequestSection from '@presentation/sections/requests/GetMyRequestSection';

function MyRequestsPage() {
  return (
    <div className={styles.MyRequestPage}>
      <MyRequestSection></MyRequestSection>
    </div>
  );
}

export default memo(MyRequestsPage);