import NxWelcome from './nx-welcome';
import { getFormattedAmount } from '@zonofi/common';

export function App() {
  return (
    <div>
      {getFormattedAmount(100000)}
      <NxWelcome title="test" />
    </div>
  );
}

export default App;
