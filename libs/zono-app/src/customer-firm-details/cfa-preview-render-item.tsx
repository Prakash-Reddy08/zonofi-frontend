import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  DivisionItemView,
  SVGS,
  Text,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import {
  Location,
  useAppSelector,
  getSelectedCfaWithDivisions,
  getShowDivisionIds,
} from '@zonofi/seller-rtk-store';

interface CFAPreviewRenderItemProps {
  item: Location;
  index?: number;
  onDivisionPress: (
    cfa: {
      id: string;
      supplierName: string;
      fulfillmentLocationCode: string;
    },
    division: {
      id: string;
      name: string;
      code: string;
    }
  ) => void;
  onRemovePress: (item: Location) => void;
  handleShowDivisionPress: (item: Location) => void;
}

export const CFAPreviewItem: React.FC<CFAPreviewRenderItemProps> = ({
  item,
  onDivisionPress = () => {},
  onRemovePress = () => {},
  handleShowDivisionPress = () => {},
}) => {
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);
  const showDivisionDataIds = useAppSelector(getShowDivisionIds);

  const isDivisionSelected = (cfaId: string, divisionId: string) => {
    return selectedCfaDivisions.some(
      (cfa) =>
        cfa.id === cfaId &&
        cfa.division.some((division) => division.id === divisionId)
    );
  };
  const showDivision = showDivisionDataIds.includes(item?.id);

  const renderDivisionItems = () => (
    <>
      <Divider style={globalStyles.divider} />
      <View
        style={[
          globalStyles.pV16,
          globalStyles.flexRow,
          globalStyles.flexWrap,
          globalStyles.pH12,
          globalStyles.borderRdBottom12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {item?.divisionData?.map((division) => (
          <DivisionItemView
            key={division.id}
            item={division}
            isSelected={isDivisionSelected(item.id, division.id)}
            onPress={() => {
              const cfa = {
                id: item.id,
                supplierName: item.supplierName,
                fulfillmentLocationCode: item.fulfillmentLocationCode,
              };

              const selectedDivision = {
                id: division.id,
                name: division.name,
                code: division.code,
              };
              onDivisionPress?.(cfa, selectedDivision);
            }}
            isEdit
          />
        ))}
      </View>
    </>
  );

  return (
    <View key={item?.id} style={[globalStyles.mB8]}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p16,
          globalStyles.pT20,
          globalStyles.borderRdTop12,
          !showDivision && globalStyles.borderRdBottom12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={globalStyles.flexRowAlCenter}>
          <Icon
            type="feather"
            name="map-pin"
            color={colors['lightTheme'].secondaryTextBlack}
            size={16}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mL8,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {item?.supplierName}
          </Text>
        </View>

        <View style={[globalStyles.flexRowAlCenter]}>
          <TouchableOpacity
            onPress={() => onRemovePress?.(item)}
            activeOpacity={0.7}
          >
            <SVGS.RemoveThread />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleShowDivisionPress?.(item)}
            style={[globalStyles.mL12]}
          >
            <Icon
              type={'feather'}
              name={showDivision ? 'chevron-up' : 'chevron-down'}
              size={26}
              color={colors['lightTheme'].textSecondaryGRey}
            />
          </TouchableOpacity>
        </View>
      </View>

      {showDivision && <>{renderDivisionItems()}</>}
    </View>
  );
};
