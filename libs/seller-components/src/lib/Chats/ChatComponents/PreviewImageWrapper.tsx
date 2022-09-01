import React from 'react';
import PinchableBox from '../../../Common/Components/PinchableBox';

const PreviewImageWrapper = (props) => {
  const {uri, style} = props;

  return <PinchableBox imageUri={uri} style={style} />;
};

export default PreviewImageWrapper;
