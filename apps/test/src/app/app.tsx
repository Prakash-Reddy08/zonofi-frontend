import NxWelcome from './nx-welcome';
import { getFormattedAmount } from '@zonofi/common';
import { SHARED_SVGS } from '@zonofi/shared';

export function App() {
  console.log('SHARED_SVGS.BulbIcon: ', SHARED_SVGS.BulbIcon);
  return (
    <div>
      {getFormattedAmount(100000)}

      <img src={SHARED_SVGS.BulbIcon} />
      <SHARED_SVGS.RejectCross />
      <NxWelcome title="test" />
    </div>
  );
}

export default App;
