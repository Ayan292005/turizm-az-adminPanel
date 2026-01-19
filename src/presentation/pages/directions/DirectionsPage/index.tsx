import DirectionSection from '@presentation/sections/directions/DirectionsSection';
import { Button } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

import styles from './directionPage.module.css';

function DirectionsPage() {
  return (
    <div className={styles.directPage}>
      <NavLink to="/directions/add">
        <Button color="default" variant="solid">
          Create
        </Button>
      </NavLink>
      <DirectionSection></DirectionSection>
    </div>
  );
}

export default memo(DirectionsPage);
