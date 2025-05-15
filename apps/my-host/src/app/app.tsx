import * as React from 'react';

import NxWelcome from './nx-welcome';

import { Link, Route, Routes } from 'react-router-dom';
import _ from 'lodash';

export function App() {
  React.useEffect(() => {
    _.isEmpty('') ? console.log() : console.log;
  }, []);
  return (
    <React.Suspense fallback={null}>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
      </ul>
      <Routes>
        <Route path="/" element={<NxWelcome title="my-host" />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
