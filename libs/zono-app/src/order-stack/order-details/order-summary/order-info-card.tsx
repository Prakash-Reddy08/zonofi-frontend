import {
  ComOrderData,
  getSelectedPrincipalAccount,
  store,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { getCalculatedAmount } from '@zonofi/common';
import { Text, View } from 'react-native';
import { Tag } from '../../../common';
import { getOrderStatus, getOrderStyle } from '../../../helpers';
import { colors, globalStyles } from '../../../styles';
import { OrderInfoLine } from './order-info-line';

interface OrderInfoCardProps {
  data: ComOrderData;
  onPressTags: () => void;
}

export const OrderInfoCard: React.FC<OrderInfoCardProps> = ({
  data,
  onPressTags,
}) => {
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const infoLines = [
    {
      icon: <SVGS.ThreadGray />,
      name: Strings.ORDER_ID,
      value: `${
        data?.orderNumber || Strings.NOT_AVAILABLE
      } • ${Strings.X_SKUS.replace(
        'X',
        data?.skuCount || '0',
      )} • ${getCalculatedAmount(data?.totalWithTax?.toString() || '0')}`,
    },
    ...(data?.orderedBy
      ? [
          {
            icon: <SVGS.AvatarGray />,
            name: `${Strings.ORDER_BY.trim()}:`,
            value: data.orderedBy,
          },
        ]
      : []),
    ...((isDistributor ? data?.tags?.length : true)
      ? [
          {
            icon: <SVGS.Tag />,
            name: `${Strings.TAGS}:`,
            isTags: true,
            tags: data?.tags || [],
            onPressTags,
          },
        ]
      : []),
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
          isDistributor
            ? selectedPrincipal?.spaceName
            : data?.customerName || '-'
        }`}
      </Text>
      <View style={[globalStyles.gap8]}>
        {infoLines.map((line, index) => (
          <OrderInfoLine
            key={index}
            icon={line.icon}
            name={line.name}
            value={line.value}
            isTags={line?.isTags}
            tags={line?.tags}
            onPressTags={onPressTags}
          />
        ))}
      </View>
    </View>
  );
};
