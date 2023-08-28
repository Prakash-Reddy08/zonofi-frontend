import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { HeaderWithSub } from './header-with-sub';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import moment from 'moment';
import { ReturnOrder } from '@zonofi/seller-rtk-store';
import {
  FileTypeEnum,
  getFormattedAmount,
  getImportSource,
  titleTruncate,
} from '../helpers';
import { Avatar, DownloadButton } from '../common';
import { ReturnStatusEnum } from '../types';

interface LatestReturnCardProps {
  isLatest?: boolean;
  item?: ReturnOrder;
  onPress: (id: number) => void;
}

const ICON_SIZE = 12;

export const LatestReturnCard: React.FC<LatestReturnCardProps> = ({
  isLatest = true,
  item,
  onPress,
}) => {
  const getReturnStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case ReturnStatusEnum.SUBMITTED:
        return Strings.SUBMITTED;
      case ReturnStatusEnum.APPROVED:
        return Strings.APPROVED_BY_CFA;
      case ReturnStatusEnum.INREVIEW:
        return Strings.INREVIEW;
      case ReturnStatusEnum.DRAFT:
        return Strings.DRAFT;
      default:
        return status;
    }
  };

  const importSource = getImportSource(item?.importSource, FileTypeEnum.RETURN);

  return (
    <ThreeVerticalSectionsCard
      onPress={() => onPress(item?.id)}
      firstSection={
        <>
          {isLatest && (
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.poppinBold16,
                  {
                    color: colors['lightTheme'].textPrimary,
                  },
                ]}
              >
                {Strings.LATEST_RETURN}
              </Text>
              <TouchableOpacity style={[globalStyles.flexRowAlCenterJcCenter]}>
                <Text
                  style={[
                    globalStyles.poppinSemiBold12,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.VIEW_ALL_RETURNS}
                </Text>
                <Icon
                  type="antdesign"
                  name="right"
                  color={colors['lightTheme'].brandiesBlue}
                  size={12}
                />
              </TouchableOpacity>
            </View>
          )}
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
          >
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
                {item?.refOrderNumber}
              </Text>
            </View>
            <HeaderWithSub
              header={Strings.BATCH_CNT}
              sub={item?.skucount.toString()}
            />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            <Avatar title={item?.cfaName || ''} />
            <HeaderWithSub
              header={Strings.RETURN_X.replace('X', 'CFA')}
              sub={titleTruncate(item?.cfaName, 20)}
              subPositionEnd={false}
            />
          </View>

          <HeaderWithSub
            header={Strings.RETURN_AMOUNT}
            sub={getFormattedAmount(item?.grossTotal)}
          />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={importSource.color}
              style={globalStyles.mR4}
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
            <Icon
              size={ICON_SIZE}
              type="font-awesome"
              name="circle"
              color={colors['lightTheme'].persianIndigo}
              style={[globalStyles.mR4, globalStyles.mL12]}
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
          {item?.status !== ReturnStatusEnum.DRAFT && (
            <DownloadButton onPressDownload={() => {}} />
          )}
        </View>
      }
    />
  );
};
