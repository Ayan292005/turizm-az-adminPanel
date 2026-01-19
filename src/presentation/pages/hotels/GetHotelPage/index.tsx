import HotelSection from '@presentation/sections/hotels/GetHotelSection';
import { Button } from 'antd';
import { memo } from 'react';
import { NavLink } from 'react-router-dom';

import styles from './GetHotelPage.module.css';

function HotelsPage() {
  return (
    <div className={styles.hotelPage}>
      <NavLink to="/hotels/add">
        <Button color="default" variant="solid">
          Create
        </Button>
      </NavLink>
      <HotelSection></HotelSection>
    </div>
  );
}

export default memo(HotelsPage);
