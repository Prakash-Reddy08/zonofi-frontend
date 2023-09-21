import React from 'react';
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import BottomSheet, {
  BottomSheetModal,
  BottomSheetView,
  TouchableOpacity,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { SVGS } from '../assets';
import LinearGradient from 'react-native-linear-gradient';

interface TabBarXProps {
  bottomTabBarProps: BottomTabBarProps;
}

const MoreOptionsTypes = {
  INVOICES: 'Invoices',
  SETTINGS: 'Settings',
  MYACCOUNT: 'MyAccount',
  HELP: 'Help',
  RAISE_TICKET: 'RaiseTicket',
};

export const TabBarX: React.FC<TabBarXProps> = ({ bottomTabBarProps }) => {
  const { descriptors, insets, navigation, state } = bottomTabBarProps;
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const [bottomInset, setContentBottomInset] = React.useState(0);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  const foucsedIcons = {
    [ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK]: SVGS['Home'],
    [ZONOAPPROUTES.CART_SCREEN]: SVGS['Cart'],
    [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['Orders'],
    [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['Returns'],
    [ZONOAPPROUTES.MORE_OPTIONS_SCREEN]: SVGS['MoreOptions'],
  };
  const inactiveIcons = {
    [ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK]: SVGS['HomeInActive'],
    [ZONOAPPROUTES.CART_SCREEN]: SVGS['CartInActive'],
    [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['OrderInActive'],
    [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['ReturnInActive'],
    [ZONOAPPROUTES.MORE_OPTIONS_SCREEN]: SVGS['MoreOptions'],
  };

  const MoreOptionsTypes = {
    INVOICES: 'Invoices',
    SETTINGS: 'Settings',
    MYACCOUNT: 'MyAccount',
    HELP: 'Help',
    RAISE_TICKET: 'RaiseTicket',
  };

  const moreOptionsConfig = Object.values(MoreOptionsTypes).map((val) => {
    return {
      icon: SVGS[val],
      label: val.replace(/([A-Z])/g, ' $1').trim(),
    };
  });

  return (
    <React.Fragment>
      <View
        onLayout={(event) => {
          setContentBottomInset(event.nativeEvent.layout.height);
        }}
        style={[
          globalStyles.flexRowAlCenterJcSpaceAr,
          globalStyles.pH12,

          { backgroundColor: colors['lightTheme'].midnightBlue },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;
          const onTabItemPress = () => {
            switch (route.name) {
              case ZONOAPPROUTES.MORE_OPTIONS_SCREEN:
                if (bottomSheetIndex === -1) {
                  console.log('LAAAA');

                  bottomSheetModalRef.current.present();
                } else {
                  console.log('luuuuu');
                  bottomSheetModalRef.current.close();
                }
                break;

              default:
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
                break;
            }
          };
          const onTabItemLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const TabIcon = ({ focused }) => {
            if (route.name === ZONOAPPROUTES.MORE_OPTIONS_SCREEN) {
              return (
                <View style={[globalStyles.flexColumnAlCenter]}>
                  <View
                    style={[
                      {
                        height: 60,
                        width: 60,
                        borderRadius: 30,
                        backgroundColor: 'white',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                    ]}
                  >
                    <LinearGradient
                      colors={[
                        colors['lightTheme'].crayolaBlue,
                        colors['lightTheme'].white,
                      ]}
                      start={{ x: 0.25, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[
                        {
                          height: 50,
                          width: 50,
                          borderRadius: 25,
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}
                    >
                      <SVGS.MoreOptions />
                    </LinearGradient>
                  </View>
                  <Text style={[globalStyles.poppinMedium10, globalStyles.mT2]}>
                    {label}
                  </Text>
                </View>
              );
            } else {
              const SVG = focused
                ? foucsedIcons[route.name]
                : inactiveIcons[route.name];
              return (
                <View
                  style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}
                >
                  <SVG />
                  <Text style={[globalStyles.poppinMedium10, globalStyles.mT2]}>
                    {label}
                  </Text>
                </View>
              );
            }
          };

          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onTabItemPress}
              onLongPress={onTabItemLongPress}
            >
              <TabIcon focused={isFocused} />
            </Pressable>
          );
        })}
      </View>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        style={[globalStyles.shadowEffect]}
        bottomInset={bottomInset}
        onChange={(index) => {
          console.log(index, 'INDEX');
          setBottomSheetIndex(index);
        }}
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <View style={[globalStyles.pB40, globalStyles.pT16]}>
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                globalStyles.alignSelfCenter,
                globalStyles.pB20,
              ]}
            >
              More Options
            </Text>
            <View style={[globalStyles.flexRowAlCenterJcSpaceAr]}>
              {moreOptionsConfig.map((val) => (
                <TouchableOpacity
                  style={[
                    globalStyles.alignItemsCenter,
                    globalStyles.justifyContentCenter,
                  ]}
                >
                  {<val.icon />}
                  <Text style={[globalStyles.poppinMedium10]}>{val.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </React.Fragment>
  );
};

interface MoreOptionsButtonProps {}

const MoreOptionsButton: React.FC<MoreOptionsButtonProps> = () => {};
