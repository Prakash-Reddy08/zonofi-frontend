import React, { useContext } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
// import { useRoute, useNavigation } from '@react-navigation/native';
import {
  colors,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate, useLocation } from 'react-router-dom';

export const ConfigSettingsHeader: React.FC = () => {
  const theme2 = useTheme() as any;
  const { fonts, fontSize } = theme2;
  // const navigation = useNavigation();
  // const route = useRoute().name;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const location = useLocation();

  const tab = (title, selected, onPress, disabled = false) => {
    const marginLeft = title === 'Workspace' ? '6%' : '14%';
    return (
      <TouchableOpacity
        style={{ marginLeft }}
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
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={{
          backgroundColor: theme.header.primary,
          height: 50,
          flexDirection: 'column',
          margin: 10,
          borderRadius: 4,
        }}
      >
        <View
          style={[
            styles.mainView,
            {
              backgroundColor: theme.header.primary,
              borderRadius: 12,
            },
          ]}
        >
          <Animated.View>
            <View style={styles.animatedMainView}>
              <View style={styles.tabView}>
                {tab(
                  'Workspace',
                  location.pathname ===
                    PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS,
                  () => {
                    navigate(PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS);
                  }
                )}
                {/* {tab(
                  'Divisions',
                  location.pathname ===
                    PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS,
                  () => {
                    navigate(
                      PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS
                    );
                  }
                )}
                {tab(
                  'Customers Groups',
                  location.pathname ===
                    PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS,
                  () => {
                    navigate(
                      PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS
                    );
                  }
                )}
                {tab(
                  'Customers',
                  location.pathname ===
                    PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS,
                  () => {
                    navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS);
                  }
                )} */}
              </View>
            </View>
          </Animated.View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    height: '9%',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: 66,
    backgroundColor: colors.darkGunmetal.color,
  },
});

export default ConfigSettingsHeader;
