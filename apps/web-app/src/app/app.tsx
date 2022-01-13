import React from 'react';
import { ButtonVariants, ZButton } from '@zonofi/design-system';
import { Button } from 'react-native';
import NxWelcome from './nx-welcome';

export function App() {
  return (
    <>
      {/* <NxWelcome title="web-app" /> */}
      {/* <Button title='Text' /> */}
      <ZButton text='zbutton' variant={ButtonVariants.color_filled_action} />
      <div />
    </>
  );
}

export default App;
