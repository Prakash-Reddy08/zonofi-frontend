// CustomerItemActions.tsx
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';

interface CustomerItemActionsProps {
  showSelection?: boolean;
  showStatus?: boolean;
  showRemove?: boolean;
  isDisabled?: boolean;
  isSelected?: boolean;
  localSelected?: boolean;
  checkMode?: string;
  customerDetails?: {
    isActive?: boolean;
    status?: string;
  };
  onRemovePress?: (id: string) => void;
  removeLoader?: boolean;
  itemId?: string;
  removeCustomerId?: string;
  setRemoveCustomerId?: (id: string) => void;
  messageSentStatus?: (status: string) => JSX.Element;
}

export const CustomerItemActions: React.FC<CustomerItemActionsProps> = ({
  showSelection,
  showStatus,
  showRemove,
  isDisabled,
  isSelected,
  localSelected,
  checkMode,
  customerDetails,
  onRemovePress,
  removeLoader,
  itemId,
  removeCustomerId,
  setRemoveCustomerId,
  messageSentStatus,
}) => {
  return (
    <View style={[globalStyles.flexRow]}>
      {showSelection && (
        <View style={[globalStyles.mR10]}>
          {!customerDetails?.isActive ? (
            <Icon
              type="antdesign"
              name="minuscircle"
              color={colors['lightTheme'].ashGray}
              size={18}
              style={[globalStyles.mR2]}
            />
          ) : (
            <Icon
              type={'material'}
              name={
                checkMode === 'both'
                  ? isSelected && localSelected
                    ? 'check-circle'
                    : 'radio-button-unchecked'
                  : isSelected || localSelected
                    ? 'check-circle'
                    : 'radio-button-unchecked'
              }
              color={
                isDisabled && isSelected
                  ? colors['lightTheme'].ashGray
                  : checkMode === 'both'
                    ? isSelected && localSelected
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].ashGray
                    : isSelected || localSelected
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].ashGray
              }
              size={20}
            />
          )}
        </View>
      )}

      {showStatus && (
        <View style={[globalStyles.mR10]}>
          {messageSentStatus?.(String(customerDetails?.status))}
        </View>
      )}

      {showRemove &&
        (removeLoader && itemId === removeCustomerId ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].red70Opacity}
            style={[globalStyles.mR10]}
          />
        ) : (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[globalStyles.mR10]}
            hitSlop={globalStyles.hitSlopStyle}
            onPress={() => {
              setRemoveCustomerId?.(itemId || '');
              onRemovePress?.(itemId || '');
            }}
          >
            <SVGS.Delete width={20} height={20} />
          </TouchableOpacity>
        ))}
    </View>
  );
};
