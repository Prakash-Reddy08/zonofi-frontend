import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { hash } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import {
  getAllSelectedItems,
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { AnimatedTextInput, Text } from '../common';
import { InputKeyboardType, MODAL_TYPES } from '../types';
import { Strings } from '../constants';

interface CfaItemViewProps {
  item: any;
  index: number;
  onItemPress?: (item: any) => void;
  isLast?: boolean;
  type?: string;
  requireCheckbox?: boolean;
  isDisabled?: boolean;
  requireRemove?: boolean;
  onRemovePress?: (item: any) => void;
  numberOfDivisions?: number;
  checDefaultCfa?: boolean;
  isShowMoqInput?: boolean;
  onUpdateMOQ?: (id: string, moq: string) => void;
  moq?: string;
}

export const CfaItemView: React.FC<CfaItemViewProps> = ({
  item,
  index,
  onItemPress,
  isLast,
  moq,
  type = MODAL_TYPES.CFA_DIVISION,
  requireCheckbox = true,
  isDisabled = false,
  requireRemove = false,
  onRemovePress,
  numberOfDivisions = 0,
  checDefaultCfa = false,
  isShowMoqInput,
  onUpdateMOQ,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(item?.id, backGrounds.length)];

  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const { cfa } = getSellerCustomer ?? {};

  const isItemSelected = allSelectedItems?.some(
    (selectedItem) => selectedItem.id === item.id
  );
  const defaultCfaSelected = cfa?.some(
    (selectedItem) => selectedItem.id === item.id
  );

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        index === 0 && globalStyles.borderRdTop12,
        isLast && globalStyles.borderRdBottom12,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
      onPress={() => onItemPress?.(item)}
      disabled={isDisabled || (checDefaultCfa && defaultCfaSelected)}
    >
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.gap12,
          globalStyles.pV10,
          globalStyles.pL14,
          globalStyles.pR18,
        ]}
      >
        <View
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.borderRd100,
            globalStyles.WH36,
            { backgroundColor: bgColor },
          ]}
        >
          <SVGS.CFASLocation />
        </View>
        <View style={globalStyles.gap12}>
          <View style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}>
            <View style={[globalStyles.mL12]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {type === MODAL_TYPES.CFA_DIVISION
                  ? item?.supplierName
                  : item?.name}
              </Text>

              {type !== MODAL_TYPES.CFA_DIVISION && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.mV2,
                    { color: colors['lightTheme'].textPrimaryGrey },
                  ]}
                >
                  {`+91 ${item?.mobile?.slice(3)}`}
                </Text>
              )}

              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textPrimaryGrey },
                ]}
              >
                {type === MODAL_TYPES.CFA_DIVISION
                  ? `${numberOfDivisions} ${Strings.DIVISIONS}`
                  : `${item?.userType}${
                      item?.userRole
                        ? ` ${Strings.DOT_SEPERATOR_M} ${startCase(
                            camelCase(item?.userRole)
                          )}`
                        : ''
                    }`}
              </Text>
            </View>
          </View>
          {requireRemove && (
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={{ top: 5, left: 5, right: 5, bottom: 5 }}
              onPress={() => onRemovePress?.(item)}
            >
              <SVGS.RemoveThread />
            </TouchableOpacity>
          )}

          {requireCheckbox && (
            <Icon
              type={'material-community'}
              name={
                checDefaultCfa && defaultCfaSelected
                  ? 'checkbox-marked-circle'
                  : isItemSelected
                  ? 'checkbox-marked-circle'
                  : 'checkbox-blank-circle-outline'
              }
              size={20}
              color={
                checDefaultCfa && defaultCfaSelected
                  ? colors['lightTheme'].textSecondaryGRey
                  : isItemSelected
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].textSecondaryGRey
              }
            />
          )}
        </View>
        {isShowMoqInput && isItemSelected && (
          <AnimatedTextInput
            label="MOQ"
            value={moq}
            onChangeText={(text) => {
              onUpdateMOQ?.(item?.id, text);
            }}
            keyboardType={InputKeyboardType.NUMBER}
            labelText={globalStyles.ttHovesMedium14.fontFamily}
            bordercolor={colors['lightTheme'].textSecondary}
            labeltextColor={colors['lightTheme'].textSecondary}
            textFontStyle={globalStyles.ttHovesMedium16}
            checkFocus={false}
            containerStyle={[globalStyles.flex1]}
          />
        )}
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.alignSelfFlexEnd,
          { width: '84%' },
        ]}
      />
    </TouchableOpacity>
  );
};
