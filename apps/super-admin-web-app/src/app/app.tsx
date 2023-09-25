// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react';
import styles from './app.module.css';
import NxWelcome from './nx-welcome';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export function App() {
  const connectedPOD = useGetConnectedPOD();
  return (
    <>
      {/* <NxWelcome title="super-admin-web-app" /> */}
      {connectedPOD.pod}
      <div />
    </>
  );
}

export default App;
