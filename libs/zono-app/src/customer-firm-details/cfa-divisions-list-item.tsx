import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider, ActivityIndicator } from 'react-native-paper';
import {
  Location,
  getCustomerLoaderState,
  getShowDivisionIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetIsUserPermitted } from '../hooks';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { Strings } from '../constants';
import { SVGS } from '../assets';

interface CFADivisonListItem {
  item: Location;
  index: number;
  isEdit?: boolean;
  handleEditPress?: (id: string) => void;
  handleCancelPress?: (id: string) => void;
  onSaveCfaDivisionsPress?: (id: string) => void;
  onRemoveCfaPress?: (id: string) => void;
  handleShowDivisionPress: (item: any) => void;
  renderDivisionItems: (item: any, withBorder?: boolean) => void;
}

export const CFADivisonListItem: React.FC<CFADivisonListItem> = ({
  item,
  index,
  isEdit,
  handleEditPress = () => {},
  handleCancelPress = () => {},
  onSaveCfaDivisionsPress = () => {},
  onRemoveCfaPress = () => {},
  handleShowDivisionPress = () => {},
  renderDivisionItems,
}) => {
  const showDivisionDataIds = useAppSelector(getShowDivisionIds);
  const showDivision = showDivisionDataIds.includes(item?.id);
  const isUserAllowedToEditCustomer = useGetIsUserPermitted(['customer_write']);

  const showLoaderState = useAppSelector(getCustomerLoaderState);

  const renderEditControls = () => (
    <>
      <Divider style={globalStyles.divider} />
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.borderRdBottom12,
          globalStyles.p16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {showLoaderState?.removeLoader ? (
          <ActivityIndicator
            size="small"
            color={colors['lightTheme'].red70Opacity}
          />
        ) : (
          <TouchableOpacity
            onPress={() => onRemoveCfaPress?.(item?.id)}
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
            onPress={() => handleCancelPress?.(item?.id)}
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

          {showLoaderState?.saveLoader ? (
            <ActivityIndicator
              size="small"
              color={colors['lightTheme'].brandiesBlue}
              style={[globalStyles.mL10]}
            />
          ) : (
            <TouchableOpacity
              onPress={() => onSaveCfaDivisionsPress?.(item?.id)}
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
    </>
  );

  return (
    <View key={item?.id} style={globalStyles.mB8}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p16,
          globalStyles.pT20,
          globalStyles.borderRdTop12,
          !showDivision && globalStyles.borderRdBottom12,
          {
            backgroundColor: colors['lightTheme'].white,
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

        <View style={[globalStyles.flexRowAlCenter]}>
          {isUserAllowedToEditCustomer && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleEditPress?.(item.id)}
              style={[{ opacity: showDivision ? 1 : 0.3 }, globalStyles.mL12]}
              disabled={!showDivision}
            >
              <SVGS.FirmEdit />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleShowDivisionPress?.(item)}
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

      {showDivision && (
        <>
          {renderDivisionItems(item)}
          {isEdit && renderEditControls()}
        </>
      )}
    </View>
  );
};
