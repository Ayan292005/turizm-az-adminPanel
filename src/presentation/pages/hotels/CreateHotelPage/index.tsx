import CreateHotelFormSection from '@presentation/sections/hotels/CreateHotelFormSection';
import { memo } from 'react';

import styles from './createHotelPage.module.css';

function CreateHotelPage() {
  return (
    <div className={styles.createPage}>
      <CreateHotelFormSection></CreateHotelFormSection>
    </div>
  );
}

export default memo(CreateHotelPage);
