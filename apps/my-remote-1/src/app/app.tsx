// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useEffect } from 'react';
import styles from './app.module.css';
import _ from 'lodash';

import NxWelcome from './nx-welcome';

export function App() {
  useEffect(() => {
    _.isEmpty('') ? console.log() : console.log;
  }, []);
  return (
    <div>
      <NxWelcome title="my-remote-1" />
    </div>
  );
}

export default App;
