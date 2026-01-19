
import { memo } from 'react';

import styles from './GetRequestPage.module.css';
import RequestSection from '@presentation/sections/requests/GetRequestSection';

function RequestsPage() {
  return (
    <div className={styles.RequestPage}>
      <RequestSection></RequestSection>
    </div>
  );
}

export default memo(RequestsPage);