import { dispatch } from '@zonofi/seller-rtk-store';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export interface ToastProps {
  open: boolean;
  setToast: (value: boolean) => void;
  onButtonClick: () => void;
  title: string;
  description: string;
  buttonText: string;
}

export const Toast = ({
  open,
  setToast,
  onButtonClick,
  title,
  description,
  buttonText,
}: ToastProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  if (!open) {
    return null;
  }
  return (
    <LinearGradientCard cardStyle={styles.toastCard}>
      <View style={styles.toastRoot}>
        <Text
          style={{
            ...theme.fontConfig.bold,
            color: theme.text.primary,
            marginBottom: 10,
          }}
        >
          {title}
        </Text>
        <Icon
          type="evilicon"
          name="close"
          size={20}
          color="#4a4c57"
          onPress={() => setToast(false)}
        />
      </View>
      <Text
        style={{
          ...theme.fontConfig.regular,
          color: theme.text.primary,
          marginBottom: 20,
        }}
      >
        {description}
      </Text>
      <View
        style={{
          alignItems: 'flex-end',
        }}
      >
        <TouchableOpacity
          onPress={onButtonClick}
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
            {buttonText}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  toastCard: {
    position: 'absolute',
    top: 10,
    right: 0,
    paddingHorizontal: 25,
    paddingVertical: 15,
    paddingBottom: 20,
    borderLeftColor: '#6BBE4D',
    borderLeftWidth: 5,
    borderRadius: 6,
    zIndex: 99,
    shadowColor: 'black',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { height: 10, width: -5 },
  },
  toastRoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
});
