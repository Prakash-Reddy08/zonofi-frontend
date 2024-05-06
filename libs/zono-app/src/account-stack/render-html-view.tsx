import React from 'react';
import { ScrollView } from 'react-native';
import RenderHtml from 'react-native-render-html';
import { globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';

interface RenderHtmlProps {
  source: {
    html: string;
  };
}

export const RenderHtmlView: React.FC<RenderHtmlProps> = ({ source }) => {
  return (
    <ScrollView style={[globalStyles.m16]}>
      <RenderHtml contentWidth={ACTUAL_WIDTH} source={source} />
    </ScrollView>
  );
};
