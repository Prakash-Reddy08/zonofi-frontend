import { FormValue, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { CheckIndicatorButton } from '@zonofi/shared';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { InputForm } from '@zonofi/zono-money-design-system';
import {
  InputFormValuesCheque,
  InputFormValuesNote,
  InputFormValuesUPI,
} from '@zonofi/seller-utilities';
import { RecordPaymentButton } from '@zonofi/seller-payment-stack';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

interface RecordPaymentFormsProps {
  calibrateFormValues: (formValues: FormValue[]) => void;
}
export const RecordPaymentForms: React.FC<RecordPaymentFormsProps> = ({
  calibrateFormValues,
}) => {
  const [currIndex, setCurrIndex] = React.useState(0);
  const [formValues, setFormValues] = React.useState<FormValue[]>([]);
  const scrollRef = React.useRef<Animated.ScrollView>();
  const fullWidth = wp(100);
  const fullHeight = hp(100);
  const checkIndicatorTextArray = [
    {
      text: Strings.CASH,
    },
    {
      text: Strings.UPI,
    },
    {
      text: Strings.CHEQUE,
    },
  ];

  const formValueElementsArray = [
    {
      forms: InputFormValuesNote,
    },
    {
      forms: InputFormValuesUPI,
    },
    {
      forms: InputFormValuesCheque,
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
      let index = Math.round(event.nativeEvent.contentOffset.x / fullWidth);
      if (currIndex !== index) {
        setCurrIndex(index);
      }
    }
  };

  return (
    <React.Fragment>
      <View
        style={[
          styles.container,
          {
            width: fullWidth,
          },
        ]}
      >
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
        {formValueElementsArray.map((val, index) => (
          <View
            key={index}
            style={[
              styles.form,
              {
                width: fullWidth,
              },
            ]}
          >
            <InputForm
              inputs={val.forms}
              onValuesChanged={(values) => {
                setFormValues(values);
              }}
            />
            <RecordPaymentButton amount={1} navigate={() => {}} />
          </View>
        ))}
      </Animated.ScrollView>
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    paddingHorizontal: wvp(10),
    marginTop: hvp(15),
  },
  form: { flexDirection: 'column', paddingHorizontal: wvp(10) },
});
