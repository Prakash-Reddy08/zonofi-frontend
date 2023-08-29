import React, { useContext } from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
// import { useNavigation, useRoute } from '@react-navigation/native';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import {
  ALL_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import {
  updateSearchActive,
  updateSearchKey,
  updatePaginationKey,
  dispatch,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';
const SalesSettingsHeader = () => {
  const theme1 = useTheme();
  const { fonts } = theme1;
  // const route = useRoute();
  // const navigation = useNavigation();
  // const cfa = route.name === 'cfa';
  // const division = route.name === 'division';
  const currentTheme = useContext(ThemeContext);
  const location = useLocation();
  const { theme } = currentTheme;
  // const configSettings = route.name === 'configSettings';
  const navigate = useNavigate();

  const navigateTo = (screen, params = {}) => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updatePaginationKey(20));
    dispatch(clearAppliedFilter());
  };

  const goBack = () => {
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  const tab = (title, selected, onPress, disabled = false) => {
    const marginLeft = title === 'CFA' ? '4%' : '26%';
    return (
      <TouchableOpacity
        style={{ marginLeft }}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            fonts.regular,
            // fontSize.p1,
            // fonts.bold,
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
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary }]}
      >
        <Animated.View>
          <View style={[styles.animatedMainView]}>
            <Pressable
              onPress={() => goBack()}
              style={{
                justifyContent: 'center',
              }}
            >
              <Icon
                name="chevron-back"
                type="ionicon"
                color={theme.text.primary}
                size={32}
                style={{ alignItems: 'center', justifyContent: 'center' }}
              />
            </Pressable>
            <View style={styles.tabView}>
              {tab(
                'CFA',
                location.pathname ===
                  PRINCIPAL_COMMERCE_APP_ROUTES.CFA_SETTINGS,
                () => {
                  navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CFA_SETTINGS);
                }
              )}
              {tab(
                'Divisions',
                location.pathname ===
                  PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_SETTINGS,
                () => {
                  navigate(PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_SETTINGS);
                }
              )}
              {tab(
                'Config Settings',
                location.pathname ===
                  PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS,
                () => {
                  navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS);
                }
              )}
            </View>
          </View>
        </Animated.View>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    width: '100%',
    height: '5.5vh',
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
    // backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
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
