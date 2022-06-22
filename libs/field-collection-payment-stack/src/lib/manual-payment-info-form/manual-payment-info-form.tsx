import {
  FloatingLabelInput,
  fontConfig,
  InputForm,
} from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import {
  FCInputFormKeys,
  InputKeyboardType,
  Inputs,
  ManualTabs,
  Strings,
} from '@zonofi/helpers';
import React from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  NativeScrollEvent,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ManualPaymentInfoFormProps {}

export const ManualPaymentInfoForm: React.FC<
  ManualPaymentInfoFormProps
> = () => {
  const primaryTab = useSharedValue(1);
  const secondaryTab = useSharedValue(0);
  const card = useSharedValue(0);
  const tabs = [ManualTabs.CASH, ManualTabs.CHQ];

  const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
  const AnimatedView = Animated.createAnimatedComponent(View);
  const sliderRef = React.useRef(null);
  const H1 = hp(47);
  const H2 = hp(77);

  const increaseHeight = () => {
    card.value = withTiming(1, {
      duration: 500,
      easing: Easing.linear,
    });
  };

  const decreaseHeight = () => {
    card.value = withTiming(0, {
      duration: 500,
      easing: Easing.linear,
    });
  };

  const togglePrimaryTab = () => {
    primaryTab.value = withTiming(1, {
      duration: 500,
      easing: Easing.linear,
    });
    secondaryTab.value = withTiming(0, {
      duration: 500,
      easing: Easing.linear,
    });
  };

  const toggleSecondaryTab = () => {
    secondaryTab.value = withTiming(1, {
      duration: 500,
      easing: Easing.linear,
    });
    primaryTab.value = withTiming(0, {
      duration: 500,
      easing: Easing.linear,
    });
  };

  const primaryTabStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      primaryTab.value,
      [0, 1],
      ['transparent', colors.zomp.color]
    );
    return {
      backgroundColor,
    };
  }, [primaryTab]);

  const secondaryTabStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      secondaryTab.value,
      [0, 1],
      ['transparent', colors.zomp.color]
    );
    return {
      backgroundColor,
    };
  }, [secondaryTab]);

  const cardStyle = useAnimatedStyle(() => {
    const height = interpolate(card.value, [0, 1], [H1, H2]);
    return {
      height,
    };
  }, [card]);

  const onNextClick = (index: number) => {
    sliderRef?.current.scrollTo({
      x: wp(100) * index,
      y: 0,
      animated: true,
    });
  };

  const onMomentumScrollEnd = (nativeEvent: NativeScrollEvent) => {
    const position = nativeEvent.contentOffset.x;
    const index = Math.round(position / wp(100));
    if (index === 0) {
      togglePrimaryTab();
      decreaseHeight();
    } else {
      toggleSecondaryTab();
      increaseHeight();
    }
  };

  const InputFormValues: Inputs[] = [
    {
      key: FCInputFormKeys.CHQNUMBER,
      label: Strings.CHEQUE_NUMBER,
      initialValue: '',
      validationRules: [],
      backgroundColor: colors.chineseBlack.color,
    },
    {
      key: FCInputFormKeys.CHQDAY,
      label: Strings.CHEQUE_DATE,
      initialValue: '',
      validationRules: [],
      backgroundColor: colors.chineseBlack.color,
    },
    {
      key: FCInputFormKeys.BANK_BRANCH_NAME,
      label: Strings.BANK_BRANCH_NAME,
      initialValue: '',
      validationRules: [],
      backgroundColor: colors.chineseBlack.color,
    },
  ];

  const onPrimaryTab = () => {
    togglePrimaryTab();
    onNextClick(0);
    decreaseHeight();
  };

  const onSecondaryTab = () => {
    toggleSecondaryTab();
    onNextClick(1);
    increaseHeight();
  };

  return (
    <AnimatedView style={[styles.card, cardStyle]}>
      <Text style={styles.cardHeader}>{Strings.SELECT_CASH_OR_CHQ}</Text>
      <View style={styles.tabsContainer}>
        <AnimatedPressable
          style={[styles.primaryTab, primaryTabStyle]}
          onPress={onPrimaryTab}
        >
          <Text style={styles.tabText}>{Strings.CASH_PAMNT}</Text>
        </AnimatedPressable>
        <AnimatedPressable
          style={[styles.secondaryTab, secondaryTabStyle]}
          onPress={onSecondaryTab}
        >
          <Text style={styles.tabText}>{Strings.CHQ}</Text>
        </AnimatedPressable>
      </View>
      <ScrollView
        horizontal
        ref={sliderRef}
        showsHorizontalScrollIndicator={false}
        snapToInterval={wp(100) - wp(2)}
        onMomentumScrollEnd={({ nativeEvent }) => {
          onMomentumScrollEnd(nativeEvent);
        }}
      >
        {tabs.map((value) => {
          return (
            <View key={value} style={styles.form}>
              <FloatingLabelInput
                mode="flat"
                label={Strings.AMOUNT}
                prefixText={Strings.RUPEE_SIGN}
                disabled={true}
                initialValue={'5,000'}
                outlineColor={colors.chineseBlack.color}
                validationRules={[]}
                keyboardType={InputKeyboardType.PHONE}
                backgroundColor={colors.chineseBlack.color}
              />

              {value === ManualTabs.CHQ && (
                <InputForm
                  inputs={InputFormValues}
                  onValuesChanged={(values) => {}}
                />
              )}

              <FloatingLabelInput
                mode="flat"
                label={Strings.NOTE}
                placeholder={''}
                initialValue={''}
                outlineColor={colors.chineseBlack.color}
                validationRules={[]}
                keyboardType={InputKeyboardType.TEXT}
                backgroundColor={colors.chineseBlack.color}
                height={hp(20)}
                multiline={true}
              />
            </View>
          );
        })}
      </ScrollView>
    </AnimatedView>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.charlestonGrey.color,
    padding: hp(1.5),
    borderRadius: 10,
  },
  cardHeader: {
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    color: colors.white.color,
    marginBottom: hp(1),
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.eerieBlack.color,
    padding: hp(1.5),
    borderRadius: 10,
  },
  primaryTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp(1),
    marginRight: hp(1),
    borderRadius: 10,
  },
  secondaryTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp(1),
    borderRadius: 10,
  },
  tabText: {
    ...fontConfig.default.circularStdBold,
    color: colors.white.color,
    fontSize: 14,
  },
  form: { padding: hp(1.5) },
});
