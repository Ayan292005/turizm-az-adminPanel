import TourSection from '@presentation/sections/tours/GetTourSection';
import { Button } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

import styles from './GetTourPage.module.css';

function ToursPage() {
  return (
    <div className={styles.getTourPage}>
      <NavLink to="/tours/add">
        <Button color="default" variant="solid">
          Create
        </Button>
      </NavLink>
      <TourSection></TourSection>
    </div>
  );
}

export default memo(ToursPage);
