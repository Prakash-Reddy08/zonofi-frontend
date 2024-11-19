import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  DivisionDaum,
  getSelectedCfaWithDivisions,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';

interface DivisionItemViewProps {
  item: DivisionDaum;
  cfaId?: string;
  isEdit?: boolean;
  onPress: (item: DivisionDaum) => void;
}

export const DivisionItemView: React.FC<DivisionItemViewProps> = ({
  item,
  cfaId,
  isEdit = false,
  onPress,
}) => {
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const isDivisionSelected = (cfaId: string, divisionId: string) => {
    return selectedCfaDivisions.some(
      (cfa) =>
        cfa.id === cfaId &&
        cfa.division.some((division) => division.id === divisionId)
    );
  };

  const isSelected = isDivisionSelected(cfaId, item.id);

  return (
    <TouchableOpacity
      key={item?.name}
      activeOpacity={0.7}
      style={globalStyles.m4}
      onPress={() => onPress(item)}
      disabled={!isEdit}
    >
      <View
        style={[
          globalStyles.pH8,
          globalStyles.pV6,
          globalStyles.borderRd6,
          globalStyles.flexRowAlCenter,
          {
            backgroundColor: isSelected
              ? colors['lightTheme'].cerulean
              : colors['lightTheme'].background,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium13,
            {
              color: isSelected
                ? colors['lightTheme'].brandiesBlue
                : colors['lightTheme'].secondaryTextBlack,
            },
          ]}
        >
          {item?.name}
        </Text>
        {isEdit && (
          <View style={globalStyles.mL5}>
            <Icon
              type="feather"
              name={isSelected ? 'x-circle' : 'plus-circle'}
              color={
                isSelected
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].secondaryTextBlack
              }
              size={14}
            />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
