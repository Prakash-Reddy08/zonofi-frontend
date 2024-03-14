import { SideBar } from './sidebar';
import { CampaignLayout } from './campaignLayout';
import React, { useContext, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemeContext } from '@zonofi/shared';

export interface StylesObj {
  textEditVisible?: boolean;
  fill?: string;
  textX?: number;
  textY?: number;
  textYTextArea?: number;
  textXTextArea?: number;
  textValue?: string;
  fontSize?: number;
  fontFamily?: string;
  width?: number;
  y?: number;
  x?: number;
  height?: number;
  fontStyle?: string;
  align?: string;
  id?: string;
  type?: string;
  image?: any;
  src?: string;
  textDecoration?: string;
}

export const Campaigns: React.FC = () => {
  const [arrayObjectsLayer, setArrayObjectsLayer] = useState<StylesObj[]>([]);
  const [selectedObject, setSelectedObject] = useState<StylesObj>();
  const [indexHistory, setindexHistory] = useState(-1);
  const [History, setHistory] = useState<StylesObj[][]>([]);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={styles.container}>
      <View style={{maxWidth: 246, width: 246}}>
        <SideBar
          setArrayObjectsLayer={setArrayObjectsLayer}
          setSelectedObject={setSelectedObject}
          History={History}
          setHistory={setHistory}
          setindexHistory={setindexHistory}
        />
      </View>

      <View style={styles.hrline} />
      <View style={{ width: '100%' }}>
        <CampaignLayout
          setSelectedObject={setSelectedObject}
          setindexHistory={setindexHistory}
          setHistory={setHistory}
          setArrayObjectsLayer={setArrayObjectsLayer}
          arrayObjectsLayer={arrayObjectsLayer}
          History={History}
          indexHistory={indexHistory}
          selectedObject={selectedObject}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hrline: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
  },
  container: {
    flexDirection: 'row',
    width: '100%',
  },
});
