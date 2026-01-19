import DirectionsTable from '@presentation/dummies/directions/DirectionsTable';
import DeleteDirectionWidget from '@presentation/widgets/directions/DeleteDirectionWidget';
import GetDirectionsWidget from '@presentation/widgets/directions/GetDirectionsWidget';


function DirectionSection() {
  return (
    <div>
      <DeleteDirectionWidget>
        <GetDirectionsWidget>
          <DirectionsTable />
        </GetDirectionsWidget>
      </DeleteDirectionWidget>
    </div>
  );
}

export default DirectionSection;
