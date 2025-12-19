import NxWelcome from './nx-welcome';
import { getFormattedAmount } from '@zonofi/common';
import { SHARED_SVGS } from '@zonofi/shared';

export function App() {
  return (
    <div>
      {getFormattedAmount(100000)}

      <img src={SHARED_SVGS.AcceptTick} />
      <NxWelcome title="test" />
    </div>
  );
}

export default App;
