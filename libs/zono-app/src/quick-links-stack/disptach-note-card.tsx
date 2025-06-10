import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import {
  DispatchList,
  getAllSelectedItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { Divider, Text } from '../common';
import {  Strings } from '../constants';
import moment from 'moment';
import { SVGS } from '../assets';
import { getDispatchStatus, getMetricValue } from '../helpers';

interface Props {
  item: DispatchList;
  onPress: (item: DispatchList) => void;
  isDetail?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  requiredSelection?: boolean;
}

export const DispatchNoteCard: React.FC<Props> = ({
  item,
  onPress,
  isDetail = false,
  containerStyle,
  requiredSelection = false,
}) => {
  const dispatchStatusObj = getDispatchStatus(item?.status);
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const isSelected = allSelectedItems?.some(
    (selectedItem) => selectedItem.id === item.id
  );

  return (
    <ThreeVerticalSectionsCard
      containerStyles={[globalStyles.gap20, containerStyle]}
      onPress={() => onPress?.(item)}
      firstSection={
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.gap12,
              globalStyles.flex1,
            ]}
          >
            {requiredSelection ? (
              isSelected ? (
                <SVGS.SquareSelected />
              ) : (
                <SVGS.SquareUnselected />
              )
            ) : (
              <></>
            )}
            <SVGS.DispatchNote />
            <View style={[globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.flexShrink1,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
                numberOfLines={2}
              >
                {item?.dispatchDocNumber}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {`${moment(item?.dispatchDate).format('DD/MM/YYYY')}${
                  item?.numOfBoxes
                    ? ` ${Strings.DOT_SEPERATOR_M} ${getMetricValue(
                        item.numOfBoxes
                      )} ${Strings.BOXES}`
                    : item?.totalWeightINKg
                    ? ` ${Strings.DOT_SEPERATOR_M} ${item.totalWeightINKg} ${Strings.KG}`
                    : ''
                }`}
              </Text>
            </View>
          </View>
          <View
            style={[
              globalStyles.pV2,
              globalStyles.pH8,
              globalStyles.borderRd3,
              { backgroundColor: dispatchStatusObj?.background },
            ]}
          >
            <Text
              style={[
                globalStyles.textAlignCenter,
                globalStyles.ttHovesMedium14,
                { color: dispatchStatusObj?.color },
              ]}
            >
              {dispatchStatusObj?.text}
            </Text>
          </View>
        </View>
      }
      secondSection={
        <>
          <Divider
            style={{
              height: 1,
              backgroundColor: colors['lightTheme'].background,
            }}
          />
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.flexWrap,
            ]}
          >
            <HeaderWithSub
              header={Strings.TRANSPORTER}
              sub={item?.transporterName || 'N/A'}
            />
            <HeaderWithSub
              header={Strings.PHONE_NUMBER}
              sub={item?.driverPhone || 'N/A'}
            />
            <HeaderWithSub
              header={Strings.DELIVERY_DATE}
              sub={
                item?.deliveryDate
                  ? moment(item?.deliveryDate).format('DD-MM-YYYY')
                  : 'N/A'
              }
            />
          </View>
        </>
      }
    />
  );
};
