import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';

export interface UploadOrderHeaderProps {
  goBack: () => void;
  goBackText: string;
}

export const BulkUploadHeader: React.FC<UploadOrderHeaderProps> = ({
  goBack,
  goBackText,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const isCfa = useAppSelector(getPrincipalWorkspaceDetails).isCfa;
  const textStyle = {
    fontSize: 16,
    color: theme.text.primary,
  };

  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: theme.dropDown.background,
          justifyContent: 'space-between',
        },
      ]}
    >
      <Pressable onPress={goBack} style={styles.headerNavigation}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={textStyle.color}
          size={28}
          style={styles.backIconStyle}
        />
        <Text
          style={{
            color: textStyle.color,
            fontSize: textStyle.fontSize,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {isCfa && selectedCustomer?.id !== ''
            ? selectedCustomer?.name
            : goBackText}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    margin: 10,
    paddingHorizontal: '1%',
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    width: '20%',
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
});
