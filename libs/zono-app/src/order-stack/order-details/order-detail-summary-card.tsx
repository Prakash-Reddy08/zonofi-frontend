import { TouchableOpacity, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../../assets';
import { Tag, Text } from '../../common';
import { getOrderSvg } from '../../common/orderSvg';
import { Strings } from '../../constants';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../../helpers';
import { OrderLedgerDetails } from '../../order-stack';
import { colors, globalStyles } from '../../styles';
import {
  ComOrderData,
  getSelectedPrincipalAccount,
  getWorkspace,
  store,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import { ThreeVerticalSectionsCard } from '../../bottom-navigation-stack';
import React from 'react';
import Icon from 'react-native-easy-icon';

interface OrderDetailSummaryCardProps {
  data: ComOrderData;
  isShowSummary?: boolean;
}

const ICON_SIZE = 18;

export const OrderDetailSummaryCard: React.FC<OrderDetailSummaryCardProps> = ({
  data,
  isShowSummary = true,
}) => {
  const importSource = getImportSource(data?.importSource, FileTypeEnum.ORDER);
  const workspace = getWorkspace(store.getState());
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <View
      style={[
        globalStyles.borderRd10,
        globalStyles.mH16,
        globalStyles.pV12,
        globalStyles.pH12,
        globalStyles.mV6,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 1,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
    >
      <OrderInfoCard data={data} />

      {/* <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRow, globalStyles.gap12]}>
          <View style={[globalStyles.alignSelfFlexStart]}>
            <SVGS.LatestOrder />
            <View
              style={[
                globalStyles.posAbsolute,
                {
                  bottom: 0,
                  right: 0,
                  backgroundColor: colors['lightTheme'].white,
                  width: ICON_SIZE,
                  height: ICON_SIZE,
                },
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.borderRd4,
              ]}
            >
              {getOrderSvg(importSource?.text)}
            </View>
          </View>
          <View style={globalStyles.gap2}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {data?.orderNumber || Strings.NOT_AVAILABLE}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {importSource.text}
            </Text>
            {data?.orderedBy && (
              <View style={[globalStyles.flexRowAlCenter]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  {Strings.ORDER_BY}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {titleTruncate(data?.orderedBy || '-', 17)}
                </Text>
              </View>
            )}
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.ORDERED_DATE} :
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {' '}
                {moment(data?.createdDate).format('MMMM DD, YYYY')}
              </Text>
            </View>
          </View>
        </View>
        {data?.status && (
          <Tag
            backgroundColor={getOrderStyle(data?.status).backgroundColor}
            textColor={getOrderStyle(data?.status).text}
            text={getOrderStatus(data?.status)}
            font={globalStyles.ttHovesMedium14}
            containerStyle={[
              globalStyles.borderRd3,
              globalStyles.mT2,
              globalStyles.alignSelfFlexStart,
            ]}
          />
        )}
      </View> */}

      {isShowSummary && (
        <>
          <TouchableOpacity
            style={[globalStyles.flexRow, globalStyles.gap12]}
            onPress={() => setIsOpen((prev) => !prev)}
          >
            <Icon
              type="entypo"
              name={`chevron-${isOpen ? 'up' : 'down'}`}
              size={18}
              color={colors['lightTheme'].brandiesBlue}
              style={[isOpen && globalStyles.mT4]}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.VIEW_ORDER_SUMMARY}
            </Text>
          </TouchableOpacity>
          {isOpen && (
            <>
              <Divider style={[globalStyles.divider, globalStyles.mV16]} />
              <OrderLedgerDetails
                legderData={{
                  totalOrderValue: Number(data?.total) + Number(data?.discount),
                  schemeSavings: Number(data?.discount),
                  grossOrderValue: Number(data?.total),
                  netOrderValue: Number(data?.totalWithTax),
                  tax: Number(data?.tax),
                }}
                isShowDivider={false}
              />
            </>
          )}
        </>
      )}
    </View>
  );
};

interface OrderInfoLineProps {
  name: string;
  value?: string;
  isTags?: boolean;
  tags?: string[];
}

const OrderInfoLine: React.FC<OrderInfoLineProps> = ({
  name,
  value,
  isTags,
  tags,
}) => {
  return (
    <View
      style={[globalStyles.flexRow, globalStyles.flexWrap, globalStyles.gap8]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {name}
        {/* {Strings.ORDER_ID} */}
      </Text>
      {isTags ? (
        !!tags?.length ? (
          <View style={[globalStyles.flexRow, globalStyles.gap4]}>
            {tags.map((tag) => (
              <Text
                style={[
                  globalStyles.ttHovesMedium10,
                  globalStyles.borderWidth1,
                  globalStyles.borderR45,
                  globalStyles.m4,
                  globalStyles.pH12,
                  globalStyles.pV2,
                  {
                    color: colors['lightTheme'].disabledGrey,
                    borderColor: colors['lightTheme'].pineGreen,
                  },
                ]}
              >
                {tag}
              </Text>
            ))}
          </View>
        ) : (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.pH6,
              globalStyles.pV2,
              globalStyles.borderWidth1,
              {
                color: colors['lightTheme'].blueRibbon,
                borderColor: colors['lightTheme'].blueRibbon,
              },
            ]}
          >
            {Strings.PLUS_ADD}
          </Text>
        )
      ) : (
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {value}
        </Text>
      )}
    </View>
  );
};

interface OrderInfoCardProps {
  data: ComOrderData;
}
const OrderInfoCard: React.FC<OrderInfoCardProps> = ({ data }) => {
  const workspace = getWorkspace(store.getState());
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const infoLines = [
    {
      name: Strings.ORDER_ID,
      value: `${
        data?.orderNumber || Strings.NOT_AVAILABLE
      } • ${Strings.X_SKUS.replace('X', data?.skuCount)} • ${getFormattedAmount(
        Number(data?.totalWithTax)
      )}`,
    },
    ...(data?.orderedBy
      ? [
          {
            name: `${Strings.ORDER_BY.trim()}:`,
            value: data.orderedBy,
          },
        ]
      : []),
    {
      name: Strings.TAGS,
      isTags: true,
      tags: [],
    },
  ];

  return (
    <View>
      {Boolean(data?.status) && (
        <Tag
          backgroundColor={getOrderStyle(data?.status).backgroundColor}
          textColor={getOrderStyle(data?.status).text}
          text={getOrderStatus(data?.status)}
          font={globalStyles.ttHovesMedium14}
          containerStyle={[
            globalStyles.borderRd3,
            globalStyles.mT2,
            globalStyles.alignSelfFlexStart,
          ]}
        />
      )}
      <Text
        style={[
          globalStyles.flexWrap,
          globalStyles.mB14,
          globalStyles.ttHovesDemiBold20,
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {`Order from ${
          isDistributor ? selectedPrincipal?.spaceName : workspace?.spaceName
        }`}
      </Text>

      <View style={[globalStyles.flexRow, globalStyles.gap12]}>
        <View style={[globalStyles.gap8]}>
          <SVGS.ThreadGray />
          {Boolean(data?.orderedBy) && <SVGS.AvatarGray />}
          <SVGS.Tag />
        </View>
        <View style={[globalStyles.gap8]}>
          {infoLines.map((line) => (
            <OrderInfoLine
              name={line.name}
              value={line.value}
              isTags={line.isTags}
              tags={line.tags}
            />
          ))}
        </View>
      </View>
    </View>
  );
};
