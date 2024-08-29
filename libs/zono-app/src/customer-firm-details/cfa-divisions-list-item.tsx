import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  globalStyles,
  Strings,
  DivisionItemView,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

interface DivisionItem {
  id: any;
  name: string;
  assignedToCustomer?: boolean;
}

interface CfaData {
  showDivision: boolean;
  id: number;
  name: string;
  divisions: DivisionItem[];
}

interface CFADivisonListItem {
  item: CfaData;
  index: number;
  isEdit: boolean;
  itemIndex: number;
  handleEditPress: (index: number) => void;
  handleCancelPress: (index: number) => void;
  onDivisionSelection: (item: any, divIndex: number, cfaIndex: number) => void;
  onSaveCfaDivisiosPress: (index: number) => void;
  onRemoveCfaPress: (index: number) => void;
  handleShowDivisionPress: (index: number) => void;
}

export const CFADivisonListItem: React.FC<CFADivisonListItem> = ({
  item,
  index,
  isEdit,
  itemIndex,
  handleEditPress,
  handleCancelPress,
  onDivisionSelection,
  onSaveCfaDivisiosPress,
  onRemoveCfaPress,
  handleShowDivisionPress,
}) => {
  return (
    <View key={item?.id} style={globalStyles.mB8}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p16,
          globalStyles.pT20,
          globalStyles.borderRdTop12,
          {
            backgroundColor: colors['lightTheme'].white,
            borderBottomLeftRadius:
              (isEdit && index === itemIndex) || item?.showDivision ? 0 : 12,
            borderBottomRightRadius:
              (isEdit && index === itemIndex) || item?.showDivision ? 0 : 12,
          },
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
            {item?.name}
          </Text>
        </View>
        {!isEdit || index !== itemIndex ? (
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[{ opacity: isEdit && index !== itemIndex ? 0.5 : 1 }]}
              onPress={() => handleEditPress(index)}
              disabled={isEdit && index !== itemIndex}
            >
              <SVGS.FirmEdit />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleShowDivisionPress(index)}
              disabled={isEdit}
              style={[{ opacity: isEdit ? 0.5 : 1 }, globalStyles.mL12]}
            >
              <Icon
                type={'feather'}
                name={item?.showDivision ? 'chevron-up' : 'chevron-down'}
                size={26}
                color={colors['lightTheme'].textSecondaryGRey}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
      {item?.showDivision && !isEdit && (
        <>
          <Divider style={globalStyles.divider} />
          <View
            style={[
              globalStyles.pV16,
              globalStyles.flexRow,
              globalStyles.flexWrap,
              globalStyles.pH12,
              globalStyles.borderRdBottom12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {item?.divisions?.map((division, divIndex) => (
              <DivisionItemView
                key={division.id}
                item={division}
                isEdit={isEdit && itemIndex === index}
                isSelected={division.assignedToCustomer}
                onPress={() => onDivisionSelection(division, divIndex, index)}
              />
            ))}
          </View>
        </>
      )}

      {isEdit && index === itemIndex && (
        <>
          <Divider style={globalStyles.divider} />
          <View
            style={[
              globalStyles.pV16,
              globalStyles.flexRow,
              globalStyles.flexWrap,
              globalStyles.pH12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {item?.divisions?.map((division, divIndex) => (
              <DivisionItemView
                key={division.id}
                item={division}
                isEdit={isEdit && itemIndex === index}
                isSelected={division.assignedToCustomer}
                onPress={() => onDivisionSelection(division, divIndex, index)}
              />
            ))}
          </View>
          <Divider style={globalStyles.divider} />
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.borderRdBottom12,
              globalStyles.p16,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity
              onPress={() => onRemoveCfaPress(index)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].red70Opacity },
                ]}
              >
                {Strings.REMOVE_CFA}
              </Text>
            </TouchableOpacity>
            <View style={globalStyles.flexRowAlCenter}>
              <TouchableOpacity
                onPress={() => handleCancelPress(index)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {Strings.CANCEL}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onSaveCfaDivisiosPress(index)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mL22,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.SAVE}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );
};
