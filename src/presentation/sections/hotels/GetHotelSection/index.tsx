import HotelsTable from '@presentation/dummies/hotels/HotelsTable';
import DeleteHotelWidget from '@presentation/widgets/hotels/DeleteHotelWidget';
import GetHotelsWidget from '@presentation/widgets/hotels/GetHotelsWidget';
import { useSearchParams } from 'react-router-dom';

function HotelSection() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page');
  const search = searchParams.get('search');
  return (
    <div>
      <DeleteHotelWidget>
        <GetHotelsWidget page={page} search={search}>
          <HotelsTable />
        </GetHotelsWidget>
      </DeleteHotelWidget>
    </div>
  );
}

export default HotelSection;
