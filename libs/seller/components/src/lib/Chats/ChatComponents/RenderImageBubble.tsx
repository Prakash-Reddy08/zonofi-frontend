import React from 'react';
import { Text, View } from 'react-native';
import FourImagesLayout from '../ImageLayouts/FourImagesLayout';
import MultipleImagesLayout from '../ImageLayouts/MultipleImagesLayout';
import OneImageLayout from '../ImageLayouts/OneImageLayout';
import ThreeImagesLayout from '../ImageLayouts/ThreeImagesLayout';
import TwoImagesLayout from '../ImageLayouts/TwoImagesLayout';

const RenderImageBubble = (props) => {
  const renderLayout = () => {
    switch (props.currentMessage.data.items.length) {
      case 1:
        return <OneImageLayout {...props} />;
      case 2:
        return <TwoImagesLayout {...props} />;
      case 3:
        return <ThreeImagesLayout {...props} />;
      case 4:
        return <FourImagesLayout {...props} />;
      default:
        return <MultipleImagesLayout {...props} />;
    }
  };
  return <View style={{ marginTop: 3 }}>{renderLayout()}</View>;
};

export default RenderImageBubble;
