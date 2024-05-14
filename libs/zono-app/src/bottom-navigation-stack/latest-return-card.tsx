import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { HeaderWithSub } from './header-with-sub';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import moment from 'moment';
import { ReturnOrder } from '@zonofi/seller-rtk-store';
import {
  FileTypeEnum,
  getImportSource,
  getReturnStatus,
  titleTruncate,
} from '../helpers';
import { Avatar, DownloadButton } from '../common';
import _ from 'lodash';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { getFormattedAmount } from '@zonofi/common';

interface LatestReturnCardProps {
  isLatest?: boolean;
  item?: ReturnOrder;
  onPress?: (id: number) => void;
  onLatestPress?: () => void;
  isLoading?: boolean;
  onDownloadPress?: () => void;
  containerStyles?: StyleProp<ViewStyle>;
}

const ICON_SIZE = 15;

export const LatestReturnCard: React.FC<LatestReturnCardProps> = ({
  isLatest = true,
  item,
  onPress,
  onLatestPress,
  isLoading,
  onDownloadPress,
  containerStyles = [],
}) => {
  const importSource = getImportSource(item?.importSource, FileTypeEnum.RETURN);
  const showDownload =
    !_.isEmpty(item?.refOrderNumber) && item?.lines?.length !== 0;

  return isLoading ? (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.mV12,
        globalStyles.borderRd8,
        containerStyles,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <ActivityIndicator />
    </View>
  ) : (
    <ThreeVerticalSectionsCard
      // border={isLatest}
      containerStyles={containerStyles}
      border={true}
      onPress={() => {
        !_.isUndefined(onPress) && onPress(item?.id);
      }}
      disabled
      firstSection={
        <>
          {isLatest && (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mB4,
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinBlack16,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {Strings.LATEST_RETURN}
              </Text>
              {UltimateConfig.APP === AppName.PHARMCONNECT ? (
                <TouchableOpacity
                  onPress={onLatestPress}
                  style={[
                    globalStyles.flexRowAlCenterJcCenter,
                    globalStyles.pH8,
                    {
                      backgroundColor: colors['lightTheme'].cashyGreenOpacity20,
                    },
                  ]}
                  disabled
                >
                  <Text
                    style={[
                      globalStyles.poppinSemiBold12,
                      {
                        color: colors['lightTheme'].cashyGreen,
                      },
                    ]}
                  >
                    {Strings.COMING_SOON}
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[globalStyles.flexRowAlCenterJcCenter]}
                  onPress={onLatestPress}
                >
                  <Text
                    style={[
                      globalStyles.poppinSemiBold12,
                      {
                        color: colors['lightTheme'].textFour,
                      },
                    ]}
                  >
                    {Strings.VIEW_ALL_RETURNS}
                  </Text>
                  <Icon
                    type="entypo"
                    name="chevron-thin-right"
                    color={colors['lightTheme'].textFour}
                    size={ICON_SIZE}
                    style={[globalStyles.mL4]}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <View>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {Strings.RETURN_DATE_X.replace(
                  'X',
                  item?.documentDate
                    ? moment(item?.documentDate).format('DD/MM/YYYY')
                    : '-'
                )}
              </Text>
              <Text
                style={[
                  globalStyles.mT2,
                  globalStyles.poppinSemiBold16,
                  {
                    color: colors['lightTheme'].crayolaBlue,
                  },
                ]}
              >
                {item?.refOrderNumber
                  ? item?.refOrderNumber
                  : Strings.NOT_AVAILABLE}
              </Text>
            </View>
            <HeaderWithSub
              header={Strings.BATCH_CNT}
              sub={item?.skucount.toString()}
              alignContents="flex-end"
            />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            <Avatar title={item?.cfaName || ''} styles={[globalStyles.mH8]} />
            <HeaderWithSub
              header={Strings.RETURN_X.replace('X', 'CFA')}
              sub={titleTruncate(item?.cfaName, 16)}
            />
          </View>
          <HeaderWithSub
            header={Strings.RETURN_AMOUNT}
            sub={getFormattedAmount(item?.grossTotal)}
            alignContents="flex-end"
            isAmount={true}
          />
        </View>
      }
      thirdSection={
        !isLatest && (
          <View
            style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
          >
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
              {UltimateConfig.APP === AppName.PHARMCONNECT && (
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Icon
                    size={ICON_SIZE}
                    type="font-awesome"
                    name="circle"
                    color={importSource.color}
                    style={[globalStyles.mR4, globalStyles.mB2]}
                  />
                  <Text
                    style={[
                      globalStyles.poppinMedium14,
                      {
                        color: importSource.color,
                      },
                    ]}
                  >
                    {importSource.text}
                  </Text>
                </View>
              )}
              <Icon
                size={ICON_SIZE}
                type="font-awesome"
                name="circle"
                color={colors['lightTheme'].persianIndigo}
                style={[globalStyles.mR4, globalStyles.mL12, globalStyles.mB2]}
              />
              <Text
                style={[
                  globalStyles.poppinMedium14,
                  { color: colors['lightTheme'].persianIndigo },
                ]}
              >
                {getReturnStatus(item?.status)}
              </Text>
            </View>
            {showDownload && (
              <DownloadButton onPressDownload={onDownloadPress} />
            )}
          </View>
        )
      }
    />
  );
};
