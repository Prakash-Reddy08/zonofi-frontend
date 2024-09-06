import React from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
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
import {
  Location,
  getShowDivisionIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CFADivisonListItem {
  item: Location;
  index: number;
  isEdit?: boolean;
  itemIndex?: number;
  handleEditPress: (index: number) => void;
  handleCancelPress: (index: number) => void;
  onDivisionSelection: (item: any, divIndex: number, cfaIndex: number) => void;
  onSaveCfaDivisiosPress: (index: number) => void;
  onRemoveCfaPress: (index: number) => void;
  handleShowDivisionPress: (item: any) => void;
  loading?: {
    save: boolean;
    remove: boolean;
  };
}

export const CFADivisonListItem: React.FC<CFADivisonListItem> = ({
  item,
  index,
  isEdit,
  itemIndex,
  handleEditPress = () => {},
  handleCancelPress = () => {},
  onDivisionSelection = () => {},
  onSaveCfaDivisiosPress = () => {},
  onRemoveCfaPress = () => {},
  handleShowDivisionPress = () => {},
  loading,
}) => {
  const showDivisionDataIds = useAppSelector(getShowDivisionIds);
  const showDivision = showDivisionDataIds.includes(item?.id);

  const renderDivisionItems = (withBorder: boolean) => (
    <>
      <Divider style={globalStyles.divider} />
      <View
        style={[
          globalStyles.pV16,
          globalStyles.flexRow,
          globalStyles.flexWrap,
          globalStyles.pH12,
          withBorder && globalStyles.borderRdBottom12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {item?.divisions?.map((division, divIndex) => (
          <DivisionItemView
            key={division.id}
            item={division}
            isEdit={isEdit && itemIndex === index}
            onPress={() => onDivisionSelection?.(division, divIndex, index)}
          />
        ))}
      </View>
    </>
  );

  const renderEditControls = () => (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.borderRdBottom12,
        globalStyles.p16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {loading.remove ? (
        <ActivityIndicator
          size="small"
          color={colors['lightTheme'].red70Opacity}
        />
      ) : (
        <TouchableOpacity
          onPress={() => onRemoveCfaPress?.(index)}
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
      )}

      <View style={globalStyles.flexRowAlCenter}>
        <TouchableOpacity
          onPress={() => handleCancelPress?.(index)}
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

        {loading.save ? (
          <ActivityIndicator
            size="small"
            color={colors['lightTheme'].brandiesBlue}
            style={[globalStyles.mL10]}
          />
        ) : (
          <TouchableOpacity
            onPress={() => onSaveCfaDivisiosPress?.(index)}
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
        )}
      </View>
    </View>
  );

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
              (isEdit && index === itemIndex) || showDivision ? 0 : 12,
            borderBottomRightRadius:
              (isEdit && index === itemIndex) || showDivision ? 0 : 12,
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
              onPress={() => handleEditPress?.(index)}
              disabled={isEdit && index !== itemIndex}
            >
              <SVGS.FirmEdit />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleShowDivisionPress?.(item)}
              disabled={isEdit}
              style={[{ opacity: isEdit ? 0.5 : 1 }, globalStyles.mL12]}
            >
              <Icon
                type={'feather'}
                name={showDivision ? 'chevron-up' : 'chevron-down'}
                size={26}
                color={colors['lightTheme'].textSecondaryGRey}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {showDivision && !isEdit && <>{renderDivisionItems(true)}</>}

      {isEdit && index === itemIndex && (
        <>
          {renderDivisionItems(false)}
          <Divider style={globalStyles.divider} />
          {renderEditControls()}
        </>
      )}
    </View>
  );
};
