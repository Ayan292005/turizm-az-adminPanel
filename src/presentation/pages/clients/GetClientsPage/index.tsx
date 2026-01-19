import ClientSection from '@presentation/sections/clients/GetClientSection';
import { memo } from 'react';

import styles from './GetClientPage.module.css';

function ClientsPage() {
  return (
    <div className={styles.clientPage}>
      <ClientSection></ClientSection>
    </div>
  );
}

export default memo(ClientsPage);
