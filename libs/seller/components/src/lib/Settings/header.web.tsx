import React, { useContext } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../Invoices/colors';
import { COMMUNICATION, PAYMENTS } from './constants';
import {
  dispatch,
  getUserPreferencesState,
  updateSelectedPreferences,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

export default (props: any) => {
  const theme2 = useTheme() as any;
  const { fonts, fontSize } = theme2;
  const route = useRoute();
  const navigation = useNavigation();
  const { show } = props;
  const linkTo = useLinkTo();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
      style={styles.wrapper}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary }]}
      >
        {/* <Icon
          type="ionicon"
          name="settings-sharp"
          size={32}
          color={theme.text.secondary}
          style={styles.headerIcon}
        /> */}
        <View style={styles.headerContainer}>
          <Text
            style={[
              styles.headerTitle,
              fonts.regular,
              {
                color: theme.enableEdit ? '#9295A5' : theme.text.secondary,
                fontFamily: theme?.fontConfig.bold.fontFamily,
              },
            ]}
          >
            My Account
          </Text>
          <Text
            style={[
              fonts.regular,
              {
                color: theme.enableEdit ? '#9295A5' : theme.text.secondary,
                fontSize: 12,
              },
            ]}
          >
            View and manage your profile, Manage your GST, Payments and
            Notification settings
          </Text>
        </View>

        {show && (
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
                      fontSize.p1,
                      fonts.bold,
                      activeTab === COMMUNICATION
                        ? [styles.selectedTab, { color: theme.highlight.text }]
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
                      fontSize.p1,
                      fonts.bold,
                      activeTab === PAYMENTS
                        ? [styles.selectedTab, { color: theme.highlight.text }]
                        : styles.tab,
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
        )}
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    height: 70,
    // backgroundColor: '#21222b',
    // flex: 1,
    flexDirection: 'row',
  },
  mainView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
  },
  headerIcon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  headerTitle: {
    color: '#fff',
    // alignSelf: 'center',
    fontSize: 20,
    fontWeight: 500,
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
    marginTop: 9,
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
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#F39C26',
    borderRadius: 3,
  },
  selectedTab: {
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  headerContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginLeft: 10,
  },
});
