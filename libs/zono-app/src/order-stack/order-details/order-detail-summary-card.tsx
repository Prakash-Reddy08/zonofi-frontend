import { getCalculatedAmount } from '@zonofi/common';
import {
  ComOrderData,
  getSelectedPrincipalAccount,
  getWorkspace,
  store,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { SVGS } from '../../assets';
import { Tag, Text } from '../../common';
import { Strings } from '../../constants';
import { getOrderStatus, getOrderStyle } from '../../helpers';
import { OrderLedgerDetails } from '../../order-stack';
import { colors, globalStyles } from '../../styles';

interface OrderDetailSummaryCardProps {
  data: ComOrderData;
  isShowSummary?: boolean;
  onPressTags: () => void;
}

const ICON_SIZE = 18;

export const OrderDetailSummaryCard: React.FC<OrderDetailSummaryCardProps> = ({
  data,
  isShowSummary,
  onPressTags,
}) => {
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
      <OrderInfoCard
        data={data}
        onPressTags={onPressTags}
        disableTagPress={isShowSummary}
      />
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
  tags?: { id: number; name: string }[];
  onPressTags: () => void;
  disableTagPress?: boolean;
}

const OrderInfoLine: React.FC<OrderInfoLineProps> = ({
  name,
  value,
  isTags,
  tags,
  onPressTags,
  disableTagPress,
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
      </Text>
      {isTags ? (
        !!tags?.length ? (
          <TouchableOpacity
            style={[globalStyles.flexRow, globalStyles.gap4]}
            onPress={onPressTags}
            disabled={disableTagPress}
          >
            {tags.map((tag) => (
              <Text
                key={tag?.id}
                style={[
                  globalStyles.ttHovesMedium10,
                  globalStyles.borderWidth1,
                  globalStyles.borderR45,
                  globalStyles.pH12,
                  globalStyles.pV2,
                  {
                    color: colors['lightTheme'].disabledGrey,
                    borderColor: colors['lightTheme'].pineGreen,
                  },
                ]}
              >
                {tag?.name}
              </Text>
            ))}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onPressTags} disabled={disableTagPress}>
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
          </TouchableOpacity>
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
  onPressTags: () => void;
  disableTagPress: boolean;
}
const OrderInfoCard: React.FC<OrderInfoCardProps> = ({
  data,
  onPressTags,
  disableTagPress,
}) => {
  const workspace = getWorkspace(store.getState());
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const infoLines = [
    {
      name: Strings.ORDER_ID,
      value: `${
        data?.orderNumber || Strings.NOT_AVAILABLE
      } • ${Strings.X_SKUS.replace(
        'X',
        data?.skuCount
      )} • ${getCalculatedAmount(data?.totalWithTax?.toString())}`,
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
      tags: data?.tags || [],
      onPressTags,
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
              isTags={line?.isTags}
              tags={line?.tags}
              onPressTags={onPressTags}
              disableTagPress={disableTagPress}
            />
          ))}
        </View>
      </View>
    </View>
  );
};
