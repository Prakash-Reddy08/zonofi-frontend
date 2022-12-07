import {
  Button,
  colors,
  fontConfig,
  Tag,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getFormattedAmount,
  getFormattedDate,
  StatusVariants,
  useAppSelector,
} from '@zonofi/seller-utilities';
import {
  getOverDueDays,
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import { ShimmerText, ShimmerView } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import GenerateQrButton from '../generate-qr-button/generate-qr-button';
import _ from 'lodash';
import {
  getCustomerInvoiceItemData,
  getWorkspace,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { shareMessage } from '@zonofi/shared';
import moment from 'moment';

/* eslint-disable-next-line */
export interface CustomerInvoiceItemProps {
  amount: number;
  date: string;
  invoiceNumber: string;
  isLoading?: boolean;
  navigate: (id: string) => void;
  onPress?: () => void;
  onRecordManually: () => void;
}

export const CustomerInvoiceItem: React.FC<CustomerInvoiceItemProps> = ({
  amount,
  date,
  invoiceNumber,
  isLoading = false,
  navigate,
  onPress,
  onRecordManually,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef = React.useRef<ShimmerRefObject>(null);
  const viewRef1 = React.useRef<ShimmerRefObject>(null);
  const viewRef2 = React.useRef<ShimmerRefObject>(null);
  const viewRef3 = React.useRef<ShimmerRefObject>(null);

  const [fetch, response] = useLazyGetPaymentLinkQuery();

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        ref3.current?.show();
        viewRef.current?.show();
        viewRef1.current?.show();
        viewRef2.current?.show();
        viewRef3.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        ref3.current?.hide();
        viewRef.current?.hide();
        viewRef1.current?.hide();
        viewRef2.current?.hide();
        viewRef3.current?.hide();
      }
    }, 1200);
  }, [isLoading]);

  const formattedInvoiceNumber = Strings.INVOICE_NUM.replace(
    'X',
    invoiceNumber
  );

  const overdueDays = `${Strings.OVERDUE_BY} ${getOverDueDays(date)}`;

  const onPressCheck = () => {
    if (!_.isUndefined(onPress)) {
      onRecordManually();
    }
  };
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const workspaceDetails = useAppSelector(getWorkspace);

  React.useEffect(() => {
    fetch({
      workspaceId: workspaceDetails?.id,
      inviteId: customer.inviteId,
    });
  }, []);

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.rowContainer}>
        <View style={styles.center}>
          {/* <ShimmerText
            ref={ref1}
            text={formattedInvoiceNumber}
            textStyle={styles.regularText}
            shimmerStyle={styles.shimmer40}
          /> */}
          <Text style={styles.regularText}>{formattedInvoiceNumber}</Text>
          {/* <ShimmerText
            ref={ref2}
            text={getFormattedDate(date)}
            textStyle={styles.mediumText}
            shimmerStyle={styles.shimmer20}
          /> */}
          <Text style={styles.mediumText}>{getFormattedDate(date)}</Text>
        </View>
        <View style={styles.center}>
          {/* <ShimmerText
            ref={ref3}
            text={getFormattedAmount(amount)}
            textStyle={styles.boldText}
            shimmerStyle={styles.shimmer20}
          /> */}
          <Text style={styles.boldText}>{getFormattedAmount(amount)}</Text>
          {moment(date).diff(moment(), 'days') < 0 && (
            // <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            //   <Tag variant={StatusVariants.ERROR} text={overdueDays} />
            // </ShimmerView>
            <View>
              <Tag variant={StatusVariants.ERROR} text={overdueDays} />
            </View>
          )}
        </View>
      </View>
      <Divider style={styles.divider} />
      <View style={styles.buttonRowContainer}>
        {/* <ShimmerView ref={viewRef1} shimmerStyle={styles.shimmerButton}> */}
        <Button
          variant="plain"
          Icon={
            <View style={{ paddingTop: 2.5, paddingRight: 5 }}>
              <Z_SVGS.RupeeDownload height={14} width={13} />
            </View>
          }
          text={Strings.RECORD_MANUALLY}
          outerStyle={{ width: wp(35) }}
          style={styles.buttonContainer}
          textStyle={styles.buttonText}
          onPress={onRecordManually}
        />
        {/* </ShimmerView> */}
        {/* <ShimmerView ref={viewRef2} shimmerStyle={styles.shimmerButton}> */}
        <GenerateQrButton
          amount={amount}
          docNumber={invoiceNumber}
          navigate={navigate}
          invoiceDate={date}
        />
        {/* </ShimmerView> */}
        {/* <ShimmerView ref={viewRef3} shimmerStyle={styles.shimmerButtonSmall}> */}
        <Button
          variant="plain"
          Icon={
            <View style={{ paddingTop: 5.5, paddingRight: 5 }}>
              <Z_SVGS.ShareIcon height={10.5} width={10.5} />
            </View>
          }
          text={Strings.SHARE}
          outerStyle={{ width: wp(22) }}
          style={styles.buttonContainer}
          textStyle={styles.buttonText}
          onPress={() =>
            shareMessage(
              `Dear ${customer?.companyName}, \n${workspaceDetails?.spaceName} has requested to pay online using ${response?.data?.linkURL}, Ignore if already paid.\nSimplify collection and Credit.`
            )
          }
        />
        {/* </ShimmerView> */}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hp(0.5),
    paddingBottom: hp(1),
    paddingTop: hp(1),
    borderRadius: 6,
    marginHorizontal: wp(2),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
  },
  buttonRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
  },
  mediumText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  boldText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    textAlign: 'right',
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginBottom: hp(1),
    marginTop: hp(2),
  },
  width35: {
    width: wp(35),
  },
  width10: {
    width: wp(10),
  },
  buttonContainer: {
    backgroundColor: colors.mayaBlue.opacity10,
    paddingVertical: hp(1),
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    color: colors.diamond.color,
    // color: colors.mayaBlue.color,
    fontSize: 12,
    textAlign: 'center',
  },
  center: { justifyContent: 'center' },
  shimmer40: {
    width: wp(40),
    marginVertical: hp(0.5),
  },
  shimmer20: {
    width: wp(20),
    marginVertical: hp(0.5),
  },
  shimmerButton: {
    width: wp(33),
    height: hp(4),
    marginVertical: hp(0.5),
  },
  shimmerButtonSmall: {
    width: wp(25),
    height: hp(4),
    marginVertical: hp(0.5),
    marginHorizontal: wp(1),
  },
});

export default CustomerInvoiceItem;
