import DirectionFormSection from '@presentation/sections/directions/CreateDirectionFormSection';
import { memo } from 'react';

import styles from './createDirectionPage.module.css';

function CreateDirectionPage() {
  return (
    <div className={styles.createDirectPage}>
      <DirectionFormSection></DirectionFormSection>
    </div>
  );
}

export default memo(CreateDirectionPage);
