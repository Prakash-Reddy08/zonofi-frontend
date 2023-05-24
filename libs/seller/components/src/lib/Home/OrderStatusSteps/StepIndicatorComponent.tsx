import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import StepIndicator from 'react-native-step-indicator';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

const data = [
  {
    stepTitle: 'Search Products',
    stepText:
      'Explore our vast selection of high-quality products and find exactly what you need to purchase',
    stepDescription: 'Browse Products',
  },
  {
    stepHeader: 'Add products to cart',
  },
  {
    stepHeader: 'Review cart',
  },
  {
    stepHeader: 'Checkout',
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

  customStepIndicator: {
    position: 'absolute',
    top: 286, // set top position for first step
    left: 108,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1D1D22', // use background color for first step
    opacity: 1,
    display: 'flex',
    justifyContent: 'flex-start',
  },
  customStepIndicatorUnfinished: {
    position: 'absolute',
    top: 396, // set top position for rest of the steps
    left: 108,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#BFC0C2', // use background color for rest of the steps
    opacity: 1,
    display: 'flex',
    justifyContent: 'flex-start',
  },
};

const StepIndicatorComponent = () => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  const navigation = useNavigation();
  const renderLabel = ({ position, stepStatus, label, currentPosition }) => {
    return (
      <View style={styles.container}>
        <Text
          style={[
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginBottom: data[position]?.stepTitle ? -15 : 0,
            },
            styles.textHeader,
          ]}
        >
          {data[position]?.stepTitle}
        </Text>
        <Text
          style={[
            {
              color: '#808285',
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
            styles.textHeader,
          ]}
        >
          {data[position]?.stepHeader}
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
            onPress={() =>
              //@ts-ignore
              navigation.navigate('principal', {
                screen: 'products',
              })
            }
          >
            <View style={{ display: 'flex', flexDirection: 'row' }}>
              <Text
                style={{
                  marginTop: 8,
                  fontSize: 16,
                  color: '#4481B4',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                {data[position]?.stepDescription}
              </Text>
              {data[position]?.stepDescription && (
                <Icon
                  type="feather"
                  name="arrow-right-circle"
                  style={{ paddingLeft: 5, marginTop: 12 }}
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
    <View style={{ flex: 1, paddingLeft: 5 }}>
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
    marginTop: 15,
    fontSize: 12,
    color: '#808285',
  },
  textHeader: {
    // textAlignVertical: 'center',
    fontSize: 16,
  },
  container: {
    display: 'flex',
    justifyContent: 'flex-start',
    paddingVertical: 25,
    width: 450,
  },
});

export default StepIndicatorComponent;
