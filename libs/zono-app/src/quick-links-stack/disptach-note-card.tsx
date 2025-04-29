import { DispatchList } from '@zonofi/seller-rtk-store';
import { getPaymentStatus } from '../helpers';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { StyleProp, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { PaymentStatusCode, getCalculatedAmount } from '@zonofi/common';
import { Divider, Text } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import moment from 'moment';
import { SVGS } from '../assets';
import { getDispatchStatus } from '../helpers/dispatch/get-dispatch-status';

interface Props {
  item: DispatchList;
  onPress: (id: string) => void;
  isDetail?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export const DispatchNoteCard: React.FC<Props> = ({
  item,
  onPress,
  isDetail = false,
  containerStyle,
}) => {
  console.log(item);
  const dispatchStatusObj = getDispatchStatus(item?.status);
  return (
    <ThreeVerticalSectionsCard
      containerStyles={[globalStyles.gap20, containerStyle]}
      onPress={() => onPress(item?.id)}
      firstSection={
        <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
          <View style={[globalStyles.flexRow, globalStyles.gap12]}>
            <SVGS.DispatchNote />
            <View style={[globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                    maxWidth: ACTUAL_WIDTH * 0.4,
                  },
                ]}
              >
                {item?.dispatchDocNumber}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {`${item?.dispatchDate}   ${
                  item?.numOfBoxes ? `.  ${item?.numOfBoxes}` : ''
                }`}
              </Text>
            </View>
          </View>
          <View
            style={[
              globalStyles.pV2,
              globalStyles.pH8,
              globalStyles.borderRd2,
              { backgroundColor: dispatchStatusObj?.background },
            ]}
          >
            <Text
              style={[
                globalStyles.textAlignCenter,
                globalStyles.ttHovesMedium14,
                {
                  color: dispatchStatusObj?.color,
                },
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
              sub={item?.transporterName ? item?.transporterName : 'N/A'}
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
