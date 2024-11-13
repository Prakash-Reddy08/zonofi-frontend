import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  DivisionItemView,
  SVGS,
  Strings,
  Text,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import {
  Location,
  useAppSelector,
  getShowDivisionIds,
  getSelectedCfaWithDivisions,
  DivisionDaum,
} from '@zonofi/seller-rtk-store';

interface CFAPreviewRenderItemProps {
  item: Location;
  index?: number;
  divisionKey?: 'divisionData' | 'division';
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
  divisionKey = 'divisionData',
}) => {
  const showDivisionDataIds = useAppSelector(getShowDivisionIds);
  const showDivision = showDivisionDataIds.includes(item?.id);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);
  const matchingItem = selectedCfaDivisions.find(
    (cfaItem) => cfaItem.id === item.id
  );
  const divisionLength = matchingItem ? matchingItem.division.length : 0;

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
        {item?.[divisionKey as keyof Location]?.map(
          (division: DivisionDaum) => (
            <DivisionItemView
              key={division.id}
              item={division}
              cfaId={item.id}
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
          )
        )}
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
        <View>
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
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.mL24,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {`${divisionLength > 9 ? divisionLength : `0${divisionLength}`}/${
              item?.[divisionKey as keyof Location]?.length > 9
                ? item?.[divisionKey as keyof Location]?.length
                : `0${item?.[divisionKey as keyof Location]?.length}`
            } ${Strings.DIVISIONS}`}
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
