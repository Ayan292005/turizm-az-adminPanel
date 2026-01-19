import UpdateHotelFormSection from '@presentation/sections/hotels/UpdateHotelFormSection';
import { useParams } from 'react-router-dom';

import styles from './UpdateHotelPage.module.css';

function UpdateHotelPage() {
  const params = useParams();
  const id = params.id as string;
  return (
    <div className={styles.updatePage}>
      <UpdateHotelFormSection id={id}></UpdateHotelFormSection>
    </div>
  );
}

export default UpdateHotelPage;
