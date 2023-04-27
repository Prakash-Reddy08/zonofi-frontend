//@ts-nocheck
import React from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

const SalesSettingsHeader = () => {
  const theme = useTheme();
  const { fonts, fontSize } = theme;
  const route = useRoute();
  const navigation = useNavigation();
  const cfa = route.name === 'cfa';
  const division = route.name === 'division';
  const configSettings = route.name === 'configSettings'

  const navigateTo = (screen, params = {}) => {
    navigation.navigate(screen, params);
  };

  const tab = (title, selected, onPress, disabled = false) => {
    const marginLeft = title === 'CFA' ? "4%" : '26%';
    return (
      <TouchableOpacity
        style={{marginLeft}}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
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
    <View style={styles.mainView}>
      <Animated.View>
        <View style={[styles.animatedMainView]}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              justifyContent: 'center',
            }}
          >
            <Icon
              name="chevron-back"
              type="ionicon"
              color={'#ffffff'}
              size={32}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </Pressable>
          <View style={styles.tabView}>
            {tab('CFA', cfa, () => {
              navigateTo('cfa');
            })}
            {tab('Division', division, () => {
              navigateTo('division');
            })}
            {tab('Config Settings', configSettings, () => {
              navigateTo('configSettings');
            })}
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    width: '100%',
    height: '8vh',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
    width: '100%',
  },
  tab: {
    color: '#909195',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTab: {
    color: '#E85B49',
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
    backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  text: {
    fontSize: 12,
    textAlign: 'center',
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
});

export default SalesSettingsHeader;
