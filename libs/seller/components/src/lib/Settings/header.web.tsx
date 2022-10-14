import React, { useState } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
//todo
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../Invoices/colors';
import { COMMUNICATION, PAYMENTS } from './constants';
import {
  useAppSelector,
  dispatch,
  updateSelectedPreferences,
  getUserPreferencesState,
  SelectedPreferences,
} from '@zonofi/seller-store';
export default (props: any) => {
  const theme = useTheme() as any;
  const { fonts, fontSize } = theme;
  const route = useRoute();
  const navigation = useNavigation();
  const { show } = props;
  const linkTo = useLinkTo();
  const navigateTo = (screen: string) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'settings' }],
    });
    //@ts-ignore
    navigation.navigate(screen);
  };
  const userPreferenceData = useAppSelector(getUserPreferencesState);
  const activeTab = userPreferenceData?.selectedPreferences?.activeTab;

  const dispatchSelectedTab = (tab) => {
    dispatch(
      updateSelectedPreferences({
        activeTab: tab,
      })
    );
  };

  return (
    <View style={styles.wrapper}>
      <Icon
        type="ionicon"
        name="settings-sharp"
        size={32}
        color="#fff"
        style={styles.headerIcon}
      />
      <Text style={[styles.headerTitle, fonts.regular]}>Preferences</Text>
     
      {show && (
        <View style={styles.mainView}>
          <Animated.View>
            <View style={styles.animatedMainView}>
              <View style={styles.tabView}>
                <TouchableOpacity
                  style={{ marginLeft: '20%' }}
                  onPress={() => {
                    dispatchSelectedTab(COMMUNICATION);
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p3,
                      fonts.bold,
                      activeTab === COMMUNICATION
                        ? styles.selectedTab
                        : styles.tab,
                      styles.paddingLeftTwenty,
                    ]}
                  >
                    Communication
                  </Text>
                  {activeTab === COMMUNICATION && (
                    <View
                      style={[
                        styles.selectedTabHighlighter,
                        styles.marginLeftTwenty,
                      ]}
                    />
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '22%' }}
                  onPress={() => {
                    //linkTo('/admin/settings/payment')
                    dispatchSelectedTab(PAYMENTS);
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p3,
                      fonts.bold,
                      activeTab === PAYMENTS ? styles.selectedTab : styles.tab,
                      styles.paddingLeftTwenty,
                    ]}
                  >
                    Payments
                  </Text>
                  {activeTab === PAYMENTS && (
                    <View
                      style={[
                        styles.selectedTabHighlighter,
                        styles.marginLeftTwenty,
                      ]}
                    />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    height: 70,
    backgroundColor: '#21222b',
    // flex: 1,
    flexDirection: 'row',
  },
  mainView: {
    flexDirection: 'row',
    backgroundColor: Colors.zonoPrimaryDark,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerIcon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  headerTitle: {
    color: '#fff',
    alignSelf: 'center',
    marginLeft: 8,
    fontSize: 20,
  },
  headerCancelButton: {
    alignSelf: 'center',
    fontSize: 12,
    color: '#ffffff',
    letterSpacing: 0,
  },
  headerSaveButton: {
    alignSelf: 'center',
    fontSize: 12,
    letterSpacing: 0,
  },
  button: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: '3rem',
    marginBottom: '3rem',
  },
  linearGradient: {
    width: '104rem',
    borderRadius: '5rem',
    justifyContent: 'center',
    alignSelf: 'center',
    marginRight: 40,
  },
  linearGradientCancel: {
    width: '104rem',
    borderRadius: '5rem',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: 'auto',
    marginRight: 12,
  },
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    height: '8.75%',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '10%',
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
});
