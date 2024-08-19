import React, { MutableRefObject, useContext, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { TouchableOpacity } from 'react-native-gesture-handler';
import StepIndicator from 'react-native-step-indicator';
import { CUSTOMER_COMMERCE_APP_ROUTES, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getActivePOOrderLines,
  getSelectedPrincipalAccount,
  openCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize: 25,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: 'black',
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: '#4481B4',
  stepStrokeUnFinishedColor: '#C4C4C4',
  separatorFinishedColor: '#4481B4',
  separatorUnFinishedColor: '#C4C4C4',
  stepIndicatorFinishedColor: '#4481B4',
  stepIndicatorUnFinishedColor: '#C4C4C4',
  stepIndicatorCurrentColor: 'black',
  stepIndicatorLabelFontSize: 13,
  currentStepIndicatorLabelFontSize: 13,
  stepIndicatorLabelCurrentColor: '#FFFFFF',
  stepIndicatorLabelFinishedColor: '#FFFFFF',
  stepIndicatorLabelUnFinishedColor: '#000000',
  labelColor: '#666666',
  labelSize: 12,
  currentStepLabelColor: '#4481B4',
};

export interface StepIndicatorComponentProps {
  tourRef: MutableRefObject<any>;
}

const StepIndicatorComponent = ({ tourRef }: StepIndicatorComponentProps) => {
  const currentTheme = useContext(ThemeContext);
  const navigate = useNavigate();
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const activeOrder = useAppSelector(getActivePOOrderLines);

  const currPos = useMemo(
    () => (activeOrder?.length > 0 ? 2 : 0),
    [activeOrder]
  );

  const { theme } = currentTheme;
  const navigateProdcuts = () => {
    navigate(
      CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
        selectedLinkedWorkSpace?.spaceName
      )
    );
  };

  const data = [
    {
      stepTitle: 'Search Products',
      stepText: 'Search from our vast collection of products. ',
      stepDescription: 'Browse Products',
      onPress: navigateProdcuts,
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
      onPress: () => dispatch(openCartModal()),
    },
    {
      stepTitle: 'Checkout',
      stepText: 'Confirm and proceed to checkout.',
      stepDescription: `Checkout PO's`,
    },
  ];

  const renderLabel = ({ position, stepStatus, label, currentPosition }) => {
    return (
      <View style={[styles.container, { marginTop: 36 }]}>
        <Text
          style={[
            {
              color: position === currPos ? theme.text.primary : '#808285',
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
            onPress={data[position]?.onPress}
            // @ts-ignore
            style={{ cursor: position === currPos ? 'pointer' : '' }}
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
                  color: position === currPos ? '#4481B4' : '#808285',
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
                  color={position === currPos ? '#4481B4' : '#808285'}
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
        currentPosition={currPos}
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
