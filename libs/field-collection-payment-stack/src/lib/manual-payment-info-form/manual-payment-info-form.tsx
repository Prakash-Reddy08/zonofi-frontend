import {
  FloatingLabelInput,
  fontConfig,
  InputForm,
} from '@zonofi/design-system';
import { Button, colors } from '@zonofi/field-collection-design-system';
import {
  FormValue,
  getDefaultOnNull,
  getValueFromKey,
  InputKeyboardType,
  Inputs,
  ManualPaymentFormItemRef,
  ManualPaymentFormRef,
  ManualTabs,
  PaymentMode,
  RecordPaymentInputFormKeys,
  Strings,
  useAppSelector,
  valueRequired,
} from '@zonofi/helpers';
import {
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  updateFormValid,
  useRecordPaymentMutation,
  updateManualPaymentSelectedTab,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import React, { forwardRef, Ref, useEffect, useState } from 'react';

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
import { useDispatch } from 'react-redux';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { ManualInputFormFields } from '../manual-input-form-fields/manual-input-form-fields';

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
  const H1 = hp(50);
  const H2 = hp(80);
  const dispatch = useDispatch();
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
  const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;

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
    setTimeout(() => {
      //@ts-ignore
      sliderRef?.current.scrollTo({
        index: index,
        animated: true,
      });
    }, 20);
  };

  const onMomentumScrollEnd = (index: number) => {
    if (index === 0) {
      togglePrimaryTab();
      decreaseHeight();
      dispatch(updateManualPaymentSelectedTab(ManualTabs.CASH));
    } else {
      toggleSecondaryTab();
      increaseHeight();
      dispatch(updateManualPaymentSelectedTab(ManualTabs.CHQ));
    }
  };

  const onPrimaryTab = () => {
    togglePrimaryTab();
    onNextClick(0);
    decreaseHeight();
    dispatch(updateManualPaymentSelectedTab(ManualTabs.CASH));
  };

  const onSecondaryTab = () => {
    toggleSecondaryTab();
    onNextClick(1);
    increaseHeight();
    dispatch(updateManualPaymentSelectedTab(ManualTabs.CHQ));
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

      <Carousel
        ref={sliderRef}
        vertical={false}
        width={wp(90)}
        loop={false}
        onSnapToItem={(index) => onMomentumScrollEnd(index)}
        data={tabs}
        pagingEnabled
        renderItem={({ index }) => (
          <ManualInputFormFields index={index} totalAmount={totalAmount} />
        )}
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
      />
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
  button: {
    paddingVertical: hp(3),
    borderRadius: 10,
    marginVertical: hp(2),
  },
});
