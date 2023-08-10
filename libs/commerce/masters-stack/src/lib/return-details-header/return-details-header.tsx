import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomSvg,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';

/* eslint-disable-next-line */
export interface ReturnDetailsHeaderProps {
  status: string;
  isNew: boolean;
  isEmpty: boolean;
  isEdit: boolean;
  setIsEdit?: (val: boolean) => void;
  goBack: () => void;
  returnId?: string;
  onAction?: () => void;
  isLoading?: boolean;
  deleteReturn?: () => void;
}

export const ReturnDetailsHeader: React.FC<ReturnDetailsHeaderProps> = ({
  status,
  isNew,
  isEmpty,
  isEdit,
  setIsEdit,
  goBack,
  returnId,
  onAction,
  isLoading,
  deleteReturn,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [hoverId, setHoverId] = useState(-1);

  const hoverButton = (
    id: number,
    text: string,
    icon: string,
    onPress?: () => void
  ) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 4,
        paddingTop: 8,
        paddingBottom: 8,
        paddingRight: 12,
        paddingLeft: 12,
        borderWidth: 1,
        backgroundColor:
          id === hoverId ? colors.steelBlue.opacity10 : 'transparent',
        borderColor:
          id === hoverId ? colors.steelBlue.opacity50 : 'transparent',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHoverId(id)}
      onMouseLeave={() => setHoverId(-1)}
      onClick={onPress}
    >
      <CustomSvg svg={icon} colors={{ fill: theme.filter.highlight }} />
      <Text
        style={{
          ...theme.fontConfig.regular,
          fontSize: 16,
          color: theme.filter.highlight,
          lineHeight: 21,
          marginLeft: 8,
        }}
      >
        {text}
      </Text>
    </div>
  );

  const actionButton = (
    text: string,
    backgroundColor: string,
    disabled: boolean
  ) => (
    <TouchableOpacity
      style={{
        backgroundColor: disabled
          ? theme.disabledButton.background
          : backgroundColor,
        ...styles.button,
      }}
      disabled={disabled || isLoading}
      onPress={onAction}
    >
      {isLoading ? (
        <LoadingSpinner size={'small'} color={colors.white.color} />
      ) : (
        <>
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: disabled ? theme.disabledButton.text : colors.white.color,
            }}
          >
            {text}
          </Text>
          <Icon
            type="material"
            name="check-circle"
            color={disabled ? theme.disabledButton.text : colors.white.color}
            size={16}
            style={{ marginLeft: 8 }}
          />
        </>
      )}
    </TouchableOpacity>
  );

  const renderRightContents = () => {
    switch (status) {
      case 'SUBMITTED':
      case 'APPROVED BY CFA':
        return (
          <View style={styles.row}>
            {hoverButton(0, 'Download', SVGS.Download)}
            {hoverButton(1, 'Print', SVGS.Download)}
          </View>
        );
      case 'DRAFT':
        return isNew ? (
          actionButton('Create Return', colors.steelBlue.color, isEmpty)
        ) : isEdit ? (
          actionButton('Save Changes', colors.steelBlue.color, false)
        ) : (
          <View style={styles.row}>
            {hoverButton(0, 'Delete', SVGS.DeleteIcon, deleteReturn)}
            <View style={styles.vDivider} />
            {hoverButton(
              1,
              'Edit',
              SVGS.CreateIcon,
              () => setIsEdit && setIsEdit(true)
            )}
            {actionButton('Submit Return', colors.apple.color, false)}
          </View>
        );
      case 'DETAILS':
        return (
          <View style={styles.row}>
            {hoverButton(0, 'Download', SVGS.Download)}
            {hoverButton(1, 'Print', SVGS.CreateIcon)}
          </View>
        );
      default:
        return null;
    }
  };

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

  return (
    <View
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginVertical: 10,
        paddingVertical: 10,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 58
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          color={theme.text.primary}
          size={16}
          style={{ marginRight: 12 }}
          onPress={goBack}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            ...theme.fontConfig.regular,
          }}
        >
          {returnId ?? '-'}
        </Text>
        <View style={{ marginHorizontal: 10 }}>
          <OrderStatusTags
            orderStatus={getStatus(status ?? '')}
            inList={false}
          />
        </View>
      </View>
      {renderRightContents()}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 160,
    justifyContent: 'center',
  },
  vDivider: {
    width: 1,
    height: 20,
    alignSelf: 'center',
    backgroundColor: colors.grey.color,
  },
});

export default ReturnDetailsHeader;
