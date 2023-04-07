import React from 'react';
import { Animated, Text, TouchableOpacity, View} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {useRoute, useNavigation} from '@react-navigation/native'
import {colors} from '@zonofi/shared'
import Header from './header'

export const ConfigSettingsHeader: React.FC = () => {
  const theme  = useTheme() as any
  const { fonts, fontSize } = theme;
  const navigation = useNavigation();
  const route = useRoute().name

  const navigateTo = (screen: string, params = {}) => {
    // @ts-ignore
    navigation.navigate(screen, params);
  };
 
  const tab = (title, selected, onPress, disabled = false) => {
    const marginLeft = title === 'Workspace' ? '6%' : '30%';
    return (
      <TouchableOpacity
        style={{ marginLeft }}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            fonts.regular,
            fontSize.p2,
            fonts.bold,
            selected ? styles.selectedTab : styles.tab,
          ]}
        >
          {title}
        </Text>
        {selected && (
          <View
            style={[styles.selectedTabHighlighter, styles.marginLeftTwenty]}
          />
        )}
      </TouchableOpacity>
    );
  };


  return (
    <>
      <Header 
        title="Config Settings" 
        goBack={() => 
          navigation.reset({
          // @ts-ignore
          routes: [{ name: 'settings' }],
        })} 
      />
        <View style={styles.mainView}>
          <Animated.View>
            <View style={styles.animatedMainView}>
            <View style={styles.tabView}>
            {tab('Workspace', route === 'workspace', () => {
              navigateTo('workspace');
            })}
            {tab('Divisions', route === 'divisions', () => {
              navigateTo('divisions');
            })}
            {tab('Customers Groups', route === 'customersGroups', () => {
              navigateTo('customersGroups');
            })}
            {tab('Customers', route === 'customers', () => {
              navigateTo('customers');
            })}
          </View>
        </View>
      </Animated.View>
      
    </View>
  </> 
  );
};

const styles = EStyleSheet.create({
    animatedMainView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 0,
      height: '10%',
    },
    tabView: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: '15rem',
    },
    tab: {
      color: '#909195',
      textTransform: 'capitalize',
      paddingBottom: 6,
    },
    selectedTab: {
      color: '#FFFFFF',
      textTransform: 'capitalize',
      paddingBottom: 6,
    },
    selectedTabHighlighter: {
      height: 3,
      backgroundColor: '#E85B49',
      borderRadius: 3,
    },
    mainView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      height: 66,
      backgroundColor: colors.darkGunmetal.color
    },

});  

export default ConfigSettingsHeader;