import React, { useContext } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import Popup from 'reactjs-popup';
import { colors } from '../colors/colors';
import CustomSvg from '../custom-svg/custom-svg';

/* eslint-disable-next-line */
export interface cfaCustomersListProps {
  navigate: () => void;
  searchLargeIcon: any;
  uploadIcon: any;
  onClickUploadFile: () => void;
}

export const CfaCustomersListOptions: React.FC<cfaCustomersListProps> = ({
  navigate,
  searchLargeIcon,
  uploadIcon,
  onClickUploadFile,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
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
            <CustomSvg
              svg={searchLargeIcon}
              colors={{ fill: theme.text.primary }}
            />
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
        <Pressable onPress={onClickUploadFile} style={[]}>
          <View style={[styles.listItem]}>
            <CustomSvg svg={uploadIcon} colors={{ fill: theme.text.primary }} />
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
