import React, { useContext, useState } from 'react';
import Images from './images';
import { TextTab } from './textTab';
import { Elements } from './elements';

import { StylesObj, StylesObject, sidebarNav } from './campaigns';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

interface SideBarProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
  selectedObject: StylesObj;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  setTab: React.Dispatch<React.SetStateAction<string>>;
  selectedStyles: StylesObject;
  handleStyleChange: (selectedObject: StylesObj) => void;
  Tab: string;
  setShowCanvas: React.Dispatch<React.SetStateAction<boolean>>;
}

export const SideBar: React.FC<SideBarProps> = ({
  setArrayObjectsLayer,
  arrayObjectsLayer,
  selectedObject,
  setSelectedObject,
  setHistory,
  setindexHistory,
  selectedStyles,
  handleStyleChange,
  setTab,
  Tab,
  setShowCanvas,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            setHistory([]);
            setShowCanvas(false);
          }}
        >
          <Icon
            type="antdesign"
            name="left"
            color="#000000"
            size={16}
            style={{ marginRight: 10 }}
          />
        </TouchableOpacity>

        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            fontSize: 16,
            marginBottom: 3,
          }}
        >
          Back to Templates
        </Text>
      </View>
      <View style={styles.separator} />
      <View style={styles.tabContainer}>
        <View style={styles.tabButtons}>
          {sidebarNav.map((eachTab) => (
            <TouchableOpacity
              key={eachTab.id}
              style={[
                styles.tabButton,
                Tab === eachTab.id && styles.activeTabButton,
              ]}
              onPress={() => setTab(eachTab.id)}
            >
              <Text
                style={[
                  {
                    color: Tab === eachTab.id ? '#4481B4' : theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    fontSize: 16,
                  },
                ]}
              >
                {eachTab.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {Tab === 'IMAGES' && (
          <Images
            setSelectedObject={setSelectedObject}
            setArrayObjectsLayer={setArrayObjectsLayer}
            setHistory={setHistory}
            setindexHistory={setindexHistory}
          />
        )}
        {Tab === 'FontStyles' && (
          <TextTab
            setArrayObjectsLayer={setArrayObjectsLayer}
            arrayObjectsLayer={arrayObjectsLayer}
            setSelectedObject={setSelectedObject}
            setHistory={setHistory}
            setindexHistory={setindexHistory}
            selectedObject={selectedObject}
            handleStyleChange={handleStyleChange}
          />
        )}
        {Tab === 'TEXT' && (
          <Elements
            setArrayObjectsLayer={setArrayObjectsLayer}
            arrayObjectsLayer={arrayObjectsLayer}
            setSelectedObject={setSelectedObject}
            setHistory={setHistory}
            setindexHistory={setindexHistory}
            selectedObject={selectedObject}
            handleStyleChange={handleStyleChange}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    height: 53,
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
  },
  tabContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 2.5,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    height: 48,
    borderBottomColor: '#ccc',
  },
  tabButton: {
    paddingVertical: 8,
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: '#4481B4',
  },
});

export default SideBar;
