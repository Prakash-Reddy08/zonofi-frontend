import React, { useEffect } from 'react';
import { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { MultiToastType } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import { LinearGradientCard } from '../linear-gradient-card/linear-gradient-card';

export interface MultiToastProps {
  toastsInfoList: ToastsInfoList[];
  closeAfterTimeout?: boolean;
}
export interface ToastsInfoList {
  open: boolean;
  onClose: () => void;
  onButtonClick?: () => void;
  title: string;
  description: string;
  showButton?: boolean;
  buttonText?: string;
  toastType?: MultiToastType;
  extraComponents?: any;
}

export const MultiToast = (
  { toastsInfoList }: MultiToastProps,
  closeAfterTimeout: boolean
) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const renderColor = (toastType: MultiToastType) => {
    switch (toastType) {
      case MultiToastType.WARNING:
        return colors.cornFlower.opacity10;
      case MultiToastType.DANGER:
        return colors.redLinearGradient.firstColor;
      case MultiToastType.SUCCESS:
        return '#6BBE4D';
      case MultiToastType.ERROR:
        return colors.redLinearGradient.firstColor;
      default:
        return '#6BBE4D';
    }
  };

  useEffect(() => {
    if (closeAfterTimeout) {
      const myTimeoutFunction = () => {
        toastsInfoList.map((toastInfo) => toastInfo.onClose());
      };

      // Set the timeout for 3 seconds
      setTimeout(myTimeoutFunction, 2000);
    }
  }, [closeAfterTimeout]);

  return (
    <View style={styles.root}>
      {toastsInfoList.map((toastInfo, index) => {
        if (!toastInfo.open) {
          return null;
        }
        return (
          <LinearGradientCard
            key={index}
            cardStyle={[
              styles.toastCard,
              {
                borderLeftColor: renderColor(
                  toastInfo.toastType ?? MultiToastType.SUCCESS
                ),
              },
            ]}
          >
            <View style={styles.toastRoot}>
              <Text
                style={{
                  ...theme.fontConfig.bold,
                  color: renderColor(
                    toastInfo.toastType ?? MultiToastType.SUCCESS
                  ),
                  fontSize: 16,
                  marginBottom: 10,
                }}
              >
                {toastInfo.title}
              </Text>
              <Icon
                type="evilicon"
                name="close"
                size={18}
                color="#4a4c57"
                onPress={toastInfo.onClose}
              />
            </View>
            <div
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
                fontSize: 15,
                marginBottom: 20,
              }}
            >
              {toastInfo.description}
            </div>
            {toastInfo.extraComponents}
            {toastInfo.showButton ? (
              <View
                style={{
                  alignItems: 'flex-end',
                }}
              >
                <TouchableOpacity
                  onPress={toastInfo.onButtonClick}
                  style={[
                    {
                      paddingHorizontal: 10,
                      paddingVertical: 8,
                      backgroundColor: '#6BBE4D',
                      borderRadius: 6,
                      width: 100,
                    },
                  ]}
                >
                  <Text
                    style={[
                      theme.fontConfig.semiBold,
                      {
                        fontSize: 14,
                        color: 'white',
                      },
                    ]}
                  >
                    {toastInfo.buttonText}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </LinearGradientCard>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 500,
    zIndex: 4200000,
  },
  toastCard: {
    paddingHorizontal: 25,
    paddingVertical: 15,
    paddingBottom: 20,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderRadius: 6,
    shadowColor: 'black',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { height: 10, width: -5 },
    width: '100%',
  },
  toastRoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    textAlign: 'left',
  },
});
