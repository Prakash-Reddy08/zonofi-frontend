import React from 'react';
import { ButtonVariants, ZButton } from '@zonofi/design-system';
import { Button } from 'react-native';
import NxWelcome from './nx-welcome';

export function App() {
  return (
    <>
     {/* <style type="text/css">{`
        @font-face {
          font-family: 'MaterialIcons';
          src: url(${require('react-native-vector-icons/Fonts/MaterialIcons.ttf')}) format('truetype');
        }
        @font-face {
          font-family: 'MaterialCommunityIcons';
          src: url(${require('react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf')}) format('truetype');
        }
      `}</style> */}
      {/* <NxWelcome title="web-app" /> */}
      {/* <Button title='Text' /> */}
      <ZButton text='zbutton' variant={ButtonVariants.color_filled_action} />
      <div />
    </>
  );
}

export default App;
