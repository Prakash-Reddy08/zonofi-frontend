import React, { useContext } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors, customizeSvg, fontConfig } from '@zonofi/shared';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface cfaCustomersListProps {
  navigate: () => void;
  searchLargeIcon: any;
  uploadIcon: any
}



export const CfaCustomersListOptions: React.FC<cfaCustomersListProps> = ({ navigate, searchLargeIcon, uploadIcon }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    // <TouchableOpacity onPress={navigate}>
    //   <Text
    //     style={{
    //       fontSize: 16,
    //       color: theme?.table.underline,
    //       ...fontConfig.default.medium,
    //     }}
    //   >
    //     Place Order
    //     <Icon
    //       type={'font-awesome'}
    //       name={'arrow-circle-right'}
    //       color={theme?.table.underline}
    //       size={12}
    //       style={styles.placeOrderIcon}
    //     />
    //   </Text>
    // </TouchableOpacity>
    <Popup
    trigger={
      <span
        style={{
          marginLeft: 'auto',
          color: '#9295a5',
          fontSize: 24,
        }}
      >
        {' '}
        &#8942;{' '}
      </span>
    }
    position={['bottom right', 'bottom left', 'bottom center']}
    on={['hover', 'focus']}
    closeOnDocumentClick
    nested
    
    >

<View
  style={{
    backgroundColor: theme.dropDown.background,
    borderWidth: 1,
    borderColor: colors.chineseWhite.primary,
    borderRadius: 6,
    borderStyle: 'solid',
  }}
>
  <Pressable onPress={navigate} style={[]}>
    <View style={[styles.listItem]}>
      <>
        {customizeSvg(  searchLargeIcon, { fill: theme.text.primary })}
      </>
      <Text
        style={[
          styles.listText,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
      >
        Search and Add Products
      </Text>
    </View>
  </Pressable>
  <Pressable
  //  onPress={goToUploadOrder}
   
   style={[]}>
    <View style={[styles.listItem]}>
      <>{customizeSvg(uploadIcon, { fill: theme.text.primary })}</>
      <Text
        style={[
          styles.listText,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
      >
        Upload File
      </Text>
    </View>
  </Pressable>
</View>

    </Popup>
    
  );
};

const styles = StyleSheet.create({
  placeOrderIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
});

export default CfaCustomersListOptions;
