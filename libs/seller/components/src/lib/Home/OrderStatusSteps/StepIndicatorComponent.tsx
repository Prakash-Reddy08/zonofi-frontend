import React, { MutableRefObject, useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import StepIndicator from 'react-native-step-indicator';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { dispatch, updateBrowseProducts } from '@zonofi/seller-rtk-store';

const data = [
  {
    stepTitle: 'Search Products',
    stepText: 'Search from our vast collection of products. ',
    stepDescription: 'Browse Products',
  },
  {
    stepTitle: 'Add products to cart',
    stepText: 'Choose products from catalogue.',
    stepDescription: 'Browse Products',
  },
  {
    stepTitle: 'Review cart',
    stepText:
      'Proceed to cart and review items added before proceeding further.',
    stepDescription: 'Go to Cart',
  },
  {
    stepTitle: 'Checkout',
    stepText: 'Confirm and proceed to checkout.',
    stepDescription: `Checkout PO's`,
  },
];

const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize: 25,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: 'black',
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: '#4285F4',
  stepStrokeUnFinishedColor: '#C4C4C4',
  separatorFinishedColor: '#4285F4',
  separatorUnFinishedColor: '#C4C4C4',
  stepIndicatorFinishedColor: '#4285F4',
  stepIndicatorUnFinishedColor: '#C4C4C4',
  stepIndicatorCurrentColor: 'black',
  stepIndicatorLabelFontSize: 13,
  currentStepIndicatorLabelFontSize: 13,
  stepIndicatorLabelCurrentColor: '#FFFFFF',
  stepIndicatorLabelFinishedColor: '#FFFFFF',
  stepIndicatorLabelUnFinishedColor: '#000000',
  labelColor: '#666666',
  labelSize: 12,
  currentStepLabelColor: '#4285F4',
};

export interface StepIndicatorComponentProps {
  tourRef: MutableRefObject<any>;
}

const StepIndicatorComponent = ({ tourRef }: StepIndicatorComponentProps) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  // const navigation = useNavigation();
  const navigateProdcuts = () => {
    dispatch(updateBrowseProducts(true));
    // //@ts-ignore
    // navigation.navigate('principal',{
    //   screen:'products'
    // })
  };
  const renderLabel = ({ position, stepStatus, label, currentPosition }) => {
    return (
      <View style={[styles.container, { marginTop: position === 0 ? 38 : 36 }]}>
        <Text
          style={[
            {
              color: position === 0 ? theme.text.primary : '#808285',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
            styles.textHeader,
          ]}
        >
          {data[position]?.stepTitle}
        </Text>
        {data[position]?.stepText && (
          <Text
            style={[
              styles.text,
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          >
            {data[position]?.stepText}
          </Text>
        )}
        {data[position]?.stepDescription && (
          <TouchableOpacity
            onPress={() => (position === 0 ? navigateProdcuts() : '')}
            style={{
              //@ts-ignore
              cursor: position === 0 ? 'pointer' : '',
            }}
          >
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color:
                    position === 0
                      ? '#4481B4'
                      : theme.enableEdit
                      ? '#808285'
                      : '#808285',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                {data[position]?.stepDescription}
              </Text>
              {data[position]?.stepDescription && (
                <Icon
                  type="feather"
                  name="arrow-right-circle"
                  style={{ paddingLeft: 5, paddingTop: 5 }}
                  color="#4481B4"
                />
              )}
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={{ flex: 1, paddingLeft: 5 }} ref={tourRef}>
      <StepIndicator
        customStyles={customStyles}
        currentPosition={0}
        labels={data.map((step) => step.stepTitle)}
        renderLabel={renderLabel}
        stepCount={data.length}
        direction="vertical"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    color: '#808285',
  },
  textHeader: {
    // textAlignVertical: 'center',
    fontSize: 16,
  },
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: 450,
    height: 62,
    paddingLeft: 5,
  },
});

export default StepIndicatorComponent;
