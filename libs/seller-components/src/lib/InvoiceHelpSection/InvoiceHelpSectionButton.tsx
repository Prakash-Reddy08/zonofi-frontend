import React from 'react';
import { Pressable } from 'react-native';
import { Button, Text } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';

interface InvoiceHelpSectionButtonProps {
  label: string;
  onPress: any;
  isHeaderAvailable?: boolean;
  isButtonTwoAvailable?: boolean;
  isMiddleOne?: boolean;
}

const InvoiceHelpSectionButton: React.FC<InvoiceHelpSectionButtonProps> = ({
  label,
  onPress,
  isHeaderAvailable,
  isButtonTwoAvailable,
  isMiddleOne,
}) => {
  return (
    <Pressable
      style={[
        styles.recordPaymentPresseble,
        {
          width: isMiddleOne ? '50%' : '35%',
          height: !isHeaderAvailable
            ? !isButtonTwoAvailable
              ? isMiddleOne
                ? '85%'
                : '75%'
              : '75%'
            : '',
        },
      ]}
      onPress={() => {
        onPress(label);
      }}
    >
      <LinearGradient
        colors={['#50C9FF', '#007AB2']}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.recordPaymentLinearGradient,
          { width: isMiddleOne ? '98%' : '' },
        ]}
      >
        <Button
          uppercase={false}
          style={[styles.buttonStyle]}
          onPress={() => {
            onPress(label);
          }}
        >
          <Text style={styles.recordPaymentText}>{label}</Text>
        </Button>
      </LinearGradient>
    </Pressable>
  );
};

const styles = EStyleSheet.create({
  recordPaymentPresseble: {
    width: '35%',
    height: '25%',
    marginTop: '1%',
    marginLeft: '-0.5%',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  recordPaymentLinearGradient: {
    // marginLeft: '2%',
    width: '100%%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '100%',
    alignItems: 'center',
  },
  buttonStyle: {
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  recordPaymentText: {
    fontSize: RFPercentage(1),
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
});

export default InvoiceHelpSectionButton;
