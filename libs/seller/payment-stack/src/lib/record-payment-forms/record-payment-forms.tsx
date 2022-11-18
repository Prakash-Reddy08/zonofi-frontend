import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { CheckIndicatorButton } from '@zonofi/shared';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  FormKeys,
  InputFormValuesCheque,
  InputFormValuesNote,
} from '@zonofi/seller-utilities';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { RecordPaymentForm } from '../record-payment-form/record-payment-form';

interface RecordPaymentFormsProps {
  navigate: () => void;
  manual?: boolean;
  isValid?: boolean;
}
export const RecordPaymentForms: React.FC<RecordPaymentFormsProps> = ({
  navigate,
  manual = false,
  isValid = true,
}) => {
  const [currIndex, setCurrIndex] = React.useState(0);

  const scrollRef = React.useRef<Animated.ScrollView>();
  const fullWidth = wp(100);
  const fullHeight = hp(100);
  const checkIndicatorTextArray = [
    {
      text: Strings.CASH,
    },

    {
      text: Strings.CHEQUE,
    },
  ];

  const onCheckIndicatorButtonPress = (index: number) => {
    if (scrollRef) {
      //@ts-ignore
      scrollRef?.current?.scrollTo({
        x: fullWidth * index,
        animated: true,
      });
    }

    setCurrIndex(index);
  };

  const onScrollViewMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    if (event.nativeEvent) {
      const index = Math.round(event.nativeEvent.contentOffset.x / fullWidth);
      if (currIndex !== index) {
        setCurrIndex(index);
      }
    }
  };

  return (
    <React.Fragment>
      <View style={[styles.container]}>
        {checkIndicatorTextArray.map((val, index) => (
          <CheckIndicatorButton
            key={val.text}
            text={val.text}
            visible={index === currIndex}
            onPress={() => {
              onCheckIndicatorButtonPress(index);
            }}
          />
        ))}
      </View>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        snapToInterval={fullWidth}
        onMomentumScrollEnd={onScrollViewMomentumEnd}
        scrollEventThrottle={16}
        style={{
          maxHeight: fullHeight * 0.9,
          marginTop: hvp(20),
        }}
      >
        <RecordPaymentForm
          inputs={InputFormValuesNote}
          formKey={FormKeys.CashForm}
          navigate={navigate}
          manual={manual}
          manualValid={isValid}
        />

        <RecordPaymentForm
          inputs={InputFormValuesCheque}
          formKey={FormKeys.ChequeForm}
          navigate={navigate}
          manual={manual}
          manualValid={isValid}
        />
      </Animated.ScrollView>
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // paddingHorizontal: wvp(0.5),
    marginTop: hvp(15),
  },
  form: { flexDirection: 'column', paddingHorizontal: wvp(10) },
});
