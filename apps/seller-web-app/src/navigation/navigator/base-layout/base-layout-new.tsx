import {
  ALL_ROUTES,
  Environment,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, {
  MutableRefObject,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Text, View, StyleSheet, ScrollView, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import {
  SalesSettingsHeader,
  AppHeader,
  KeyboardShortcutInfo,
} from '@zonofi/seller-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { PrimarySideBar } from '../primary-sidebar/primary-sidebar';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';
import Joyride, { Step } from 'react-joyride';
import { Z_PNGS } from '@zonofi/seller-design-system';
import {
  getWorkspace,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';

export interface BaseLayoutProps {
  component: any;
  header?: boolean;
  settingsHeader?: boolean;
  configSettingsHeader?: boolean;
}

export interface DtTourSidebarLeftRefs {
  dt_home: MutableRefObject<any>;
  dt_principals: MutableRefObject<any>;
  dt_sales: MutableRefObject<any>;
  dt_reports: MutableRefObject<any>;
  dt_profile_settings: MutableRefObject<any>;
}
export interface DtTourSidebarRightRefs {
  dt_principal_selection: MutableRefObject<any>;
}

const BaseLayout: React.FC<BaseLayoutProps> = ({
  component,
  header,
  settingsHeader,
  configSettingsHeader,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const scrollViewRef = useRef<ScrollView>(null);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const selectedSidebarKey = useGetSelectedSidebarKey();
  const workspace = useAppSelector(getWorkspace);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  useEffect(() => {
    const handleResize = () => {
      const newZoomLevel = (window.innerWidth / window.screen.width) * 100;
      setZoomLevel(newZoomLevel);
    };

    handleResize(); // Initial calculation
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const location = useLocation();
  const runTour = useMemo(() => {
    return location?.state?.runTour ?? false;
  }, []);
  const [tourSteps, setTourSteps] = useState<Step[]>([]);

  const [activeStep, setActiveStep] = useState(0);

  const handleJoyrideCallback = (data) => {
    const { status, index } = data;

    if (status === 'finished' || status === 'skipped') {
      // Tour is finished or skipped, reset active step
      setActiveStep(0);
    } else {
      // Update the active step
      setActiveStep(index);
    }
  };

  const tour1 = useRef(null);
  const tour2 = useRef(null);
  const tour3 = useRef(null);
  const tour4 = useRef(null);
  const tour5 = useRef(null);
  const tour6 = useRef(null);

  const renderTourToolTipContent = (title: string, description: string) => {
    return (
      <View style={{ flexDirection: 'column' }}>
        <Text
          style={{
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 18,
            paddingBottom: 15,
            textAlign: 'left',
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            textAlign: 'left',
          }}
        >
          {description}
        </Text>
      </View>
    );
  };

  function getWindowHeight() {
    return window.innerHeight;
  }

  useEffect(() => {
    if (getWindowHeight() < 950 && loggedInUserType !== 'distributor') {
      setShowScrollArrow(true);
    }
    setTourSteps([
      {
        target: 'body',
        content: (
          <View>
            <Image
              source={{ uri: Z_PNGS.TourIntro }}
              style={{ width: 337, height: 171 }}
            />
            <Text
              style={{
                fontFamily: theme.fontConfig.medium.fontFamily,
                fontSize: 18,
                paddingTop: 15,
                textAlign: 'left',
              }}
            >
              Welcome, {_.startCase(_.camelCase(workspace?.spaceName))}
            </Text>
            <Text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingTop: 15,
                textAlign: 'left',
              }}
            >
              {isPharmConnect
                ? Strings.TOUR_INTRO_TITLE
                : Strings.TOUR_INTRO_ZONO_DIGITAL_TITLE}
            </Text>
          </View>
        ),
        locale: {
          skip: <strong aria-label="skip">Skip</strong>,
          next: (
            <Text
              style={{
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              }}
            >
              Let's Go!
            </Text>
          ),
        },
        placement: 'center',
        disableBeacon: true,
      },
      {
        target: tour1.current,
        content: renderTourToolTipContent('Home', Strings.DT_TOUR_INTRO_STEP_1),
        placement: 'right-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour2.current,
        content: renderTourToolTipContent(
          'Principals',
          Strings.DT_TOUR_INTRO_STEP_2
        ),
        placement: 'right-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour3.current,
        content: renderTourToolTipContent(
          'Sales',
          Strings.DT_TOUR_INTRO_STEP_3
        ),
        placement: 'right-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour4.current,
        content: renderTourToolTipContent(
          'Reports',
          Strings.DT_TOUR_INTRO_STEP_4
        ),
        placement: 'right-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour5.current,
        content: renderTourToolTipContent(
          'Profile Settings',
          Strings.DT_TOUR_INTRO_STEP_5
        ),
        placement: 'right-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour6.current,
        content: renderTourToolTipContent(
          'Principal Selection',
          Strings.DT_TOUR_INTRO_STEP_6
        ),
        placement: 'right-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: '#dt-tour-feed',
        content: renderTourToolTipContent(
          'Feeds',
          Strings.DT_TOUR_INTRO_STEP_7
        ),
        placement: 'bottom-end',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: '#dt-tour-principal-card',
        content: renderTourToolTipContent(
          'Principal Card',
          Strings.DT_TOUR_INTRO_STEP_8
        ),
        placement: 'right-start',
        locale: {
          last: (
            <Text
              style={{
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              }}
            >
              Done
            </Text>
          ),
          back: 'Previous',
        },
      },
    ]);
  }, []);

  const renderWrapperComponent = () => (
    <>
      {header &&
        loggedInUserType !== 'principal' &&
        loggedInUserType !== 'super-admin' && (
          <AppHeader
            selectedSidebarKey={selectedSidebarKey}
            toggleKeyboardShortcutsModal={() => setShowKeyboardShortcuts(true)}
          />
        )}
      {settingsHeader && !configSettingsHeader && <SalesSettingsHeader />}
      {/* {configSettingsHeader && <ConfigSettingsHeader />} */}
      {component}
    </>
  );

  return (
    <LinearGradient
      style={{ display: 'flex', flexDirection: 'row', flex: 1, height: '98%' }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      nativeID="base-layout"
    >
      {viewportWidth > 766 && (
        <PrimarySideBar
          leftSidebarTourRefs={{
            dt_home: tour1,
            dt_principals: tour2,
            dt_sales: tour3,
            dt_reports: tour4,
            dt_profile_settings: tour5,
          }}
          rightSidebarTourRefs={{ dt_principal_selection: tour6 }}
        />
      )}

      {/* {zoomLevel < 79 ? (
        <div
          style={{
            flex: 1,
            minHeight: '100vh',
          }}
        >
          {renderWrapperComponent()}
        </div>
      ) : ( */}
      <View
        style={{
          flex: 1,
        }}
      >
        {renderWrapperComponent()}
      </View>
      {/* )} */}

      {loggedInUserType === 'distributor' ? (
        <Joyride
          run={runTour && location.pathname === ALL_ROUTES.HOME_PAGE.path}
          steps={tourSteps}
          continuous
          disableScrolling
          debug
          showProgress
          styles={{
            options: {
              zIndex: 9999999999,
              primaryColor: '#22415A',
            },
            buttonNext: {
              backgroundColor: theme.secondary,
            },
            spotlight:
              activeStep === 1
                ? {
                    padding: '12px 0 12px 0',
                    marginTop: -12,
                  }
                : {},
          }}
          callback={handleJoyrideCallback}
        />
      ) : null}

      {loggedInUserType === 'distributor' && (
        <KeyboardShortcutInfo
          showKeyboardShortcuts={showKeyboardShortcuts}
          onClickClose={() => setShowKeyboardShortcuts(false)}
        />
      )}
    </LinearGradient>

    // </div>
  );
};

export default BaseLayout;

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    paddingTop: 20,
    alignItems: 'center',
    borderRadius: 4,
    marginVertical: 8,
    marginLeft: 10,
    flex: 0.07,
  },
  sideBar2: {
    justifyContent: 'space-between',
    paddingTop: 20,
    alignItems: 'center',
    borderRadius: 4,
    marginVertical: 8,
    marginLeft: 0,
    flex: 0.07,
  },
  sideBarBottom: {
    justifyContent: 'flex-end',
    marginBottom: 15,
    alignItems: 'center',
    height: '25%',
  },
});
