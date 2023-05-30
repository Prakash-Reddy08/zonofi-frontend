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
    stepTitle: 'Add products to cart',
  },
  {
    stepTitle: 'Review cart',
  },
  {
    stepTitle: 'Checkout',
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
              color: data[position]?.stepText ? theme.text.primary : '#808285',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginTop: data[position]?.stepText ? 50 : 0,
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
    height: 80,
    paddingLeft: 5,
  },
});

export default StepIndicatorComponent;
