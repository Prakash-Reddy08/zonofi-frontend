import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedCheckbox,
  AnimatedSearchBar,
  CheckBoxItem,
  LatestOrderCard,
  OrdersScreenHeader,
  RadioButtonItem,
  ScrollCarousel,
  SearchBar,
  SearchView,
  SectionSlider,
  Strings,
  TrackPOCard,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BlurView } from '@react-native-community/blur';
import { Divider } from 'react-native-paper';

const SLIDER_MARGIN = 60;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const BUTTON_WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
const RECENT_SEARCHES = [
  'Johnson baby shampoo 100ml',
  'Syringes',
  'Sun Screen Lotion SPF 50',
  'Ensure Diabetes Care Flavour Vanilla',
];
export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation }) => {
  const x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
  };
  const setSwapFalse = () => {
    setSwap(false);
  };
  const setSwapTrue = () => {
    setSwap(true);
  };

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  // variables
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);
  const handleSheetChanges = React.useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  const BlurBackground = () => {
    return (
      <TouchableOpacity
        style={styles.absolute}
        activeOpacity={1}
        onPress={() => {}}
      >
        <BlurView
          style={styles.absolute}
          blurType="dark"
          blurAmount={7}
          reducedTransparencyFallbackColor="white"
        />
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        {!swap && (
          <AnimatedSearchBar
            onPress={setSwapTrue}
            placeholder={Strings.SEARCH_ORDER_NO}
          />
        )}
        {swap && (
          <OrdersScreenHeader
            onNextClick={onNextClick}
            onPressSearchBar={setSwapFalse}
            onSliderPress={handlePresentModalPress}
            x={x}
          />
        )}
      </View>

      {swap ? (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            if (index === 0) {
              x.value = withSpring(0);
            } else {
              x.value = withSpring(BUTTON_WIDTH / 2);
            }
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            <FlatList
              data={[1, 2, 3]}
              style={[globalStyles.mH12]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <LatestOrderCard
                  onPress={() => {
                    //@ts-ignore
                    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
                    });
                  }}
                  isLatest={false}
                />
              )}
            />
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            <FlatList
              data={[1, 2, 3]}
              style={[globalStyles.mH12]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TrackPOCard
                  onPress={() => {
                    //@ts-ignore
                    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                      screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
                    });
                  }}
                />
              )}
            />
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView recentSearches={RECENT_SEARCHES} />
      )}

      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        backdropComponent={BlurBackground}
      >
        <View style={[globalStyles.flexColumn]}>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mH16]}
          >
            <TouchableOpacity onPress={handleCloseModalPress}>
              <Icon
                type="feather"
                name="x"
                color={colors['lightTheme'].grey}
                size={30}
              />
            </TouchableOpacity>

            <Text
              style={[
                globalStyles.poppinSemiBold18,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.FILTERS_SORT}
            </Text>
            <TouchableOpacity>
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLEAR_ALL}
              </Text>
            </TouchableOpacity>
          </View>
          <Divider style={[globalStyles.divider]} />
          <View style={[globalStyles.flexRow]}>
            <View style={[globalStyles.flexColumn, globalStyles.flex40Percent]}>
              <TouchableOpacity
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pV12,
                  globalStyles.pH16,
                  {
                    backgroundColor:
                      colors['lightTheme'].brandiesBlue10PercentOpacity,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold16,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  Sort
                </Text>
                <Icon name="dot-single" type="entypo" color="red" size={32} />
              </TouchableOpacity>
              <Text
                style={[
                  globalStyles.poppinSemiBold12,
                  globalStyles.mT24,
                  globalStyles.pH16,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                Filters
              </Text>
              <TouchableOpacity
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pV12,
                  globalStyles.pH16,
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold16,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  Sort
                </Text>
                <Icon name="dot-single" type="entypo" color="red" size={32} />
              </TouchableOpacity>
            </View>
            <Divider style={[{ height: '300%', width: 1 }]} />
            <View
              style={[
                globalStyles.flexColumn,
                globalStyles.flex60Percent,
                globalStyles.pH20,
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinMedium14,
                  globalStyles.mT20,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                ORDER TYPE
              </Text>
              <CheckBoxItem text="All" />
              <CheckBoxItem text="Upload Order" />
              <CheckBoxItem text="Email Order" />
              <CheckBoxItem text="ERP Order" />
              <CheckBoxItem text="Recommended Order" />
              {/* <Text
                style={[
                  globalStyles.poppinMedium14,
                  globalStyles.mT20,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                BY PTS
              </Text>
              <RadioButtonItem text="Low to High" />
              <RadioButtonItem text="High to Low" /> */}
            </View>
          </View>
        </View>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: 'grey',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
