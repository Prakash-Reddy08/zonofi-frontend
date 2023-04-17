import React from 'react';
import { View } from 'react-native';
import IframeComm from 'react-iframe-comm';
import { isWeb } from '@zonofi/seller-utilities';

const TermsAndConditions = () => {
  const attributes = {
    src: 'https://www.zonoapp.com/terms-of-use.html',
    width: '100%',
    height: '100%',
    frameBorder: 0, // show frame border just for fun...
    target: '_blank',
  };

  // const onReady = () => {
  //   console.log('onReady');
  //   window.open('https://www.zonoapp.com/terms-of-use.html', '_blank');
  // };

  return (
    <View style={{ flex: 1 }}>
      {isWeb() ? <IframeComm attributes={attributes} /> : null}
    </View>
  );
};

export default TermsAndConditions;
