import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  colors,
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import moment from 'moment';
import React, { memo } from 'react';

import {
  View,
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  TextStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';

/* eslint-disable-next-line */
interface Font {
  fontFamily: string;
  fontWeight:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
}

export interface InvoiceItemProps {
  id: string;
  date: string;
  amount: number;
  days: string;
  invoiceNumber: string;
  selectedIds: string[];
  onPress: () => void;
  font?: { fontLight: Font; fontRegular: Font; fontBold: Font };
}

const InvoiceItem: React.FC<InvoiceItemProps> = ({
  id,
  selectedIds,
  amount,
  invoiceNumber,
  date,
  days,
  onPress,
  font,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const ref4 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef = React.useRef<ShimmerRefObject>(null);
  const [disabled, setDisabled] = React.useState(true);

  React.useEffect(() => {
    setTimeout(() => {
      ref1.current?.show();
      ref2.current?.show();
      ref3.current?.show();
      ref4.current?.show();
      viewRef.current?.show();
      setDisabled(false);
    }, 1000);
  }, []);

const formattedInvoiceNumber = Strings.INVOICE_NUM.replace('X', invoiceNumber)
const formattedAmount = Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString())
  return (
    <TouchableOpacity key={id} onPress={onPress} style={[styles.container]}>
      <View style={styles.rowCenterAlign}>
        <ShimmerView
          style={[
            styles.checkbox,
            {
              backgroundColor: selectedIds.includes(id)
                ? colors.mediumAquamarine.color
                : colors.transparent.color,
            },
          ]}
          ref={viewRef}
          width={wp(6.5)}
          shimmerStyle={styles.shimmerView}
        >
          <Icon
            name="check"
            type="antdesign"
            color={colors.charlestonGrey.color}
            size={15}
          />
        </ShimmerView>
        <View>
          <ShimmerText
            ref={ref1}
            shimmerStyle={styles.shimmer30}
            textStyle={[styles.amount, !_.isUndefined(font) && font.fontBold]}
            text={formattedAmount}
          />

          <ShimmerText
            ref={ref2}
            shimmerStyle={styles.shimmer40}
            textStyle={[
              styles.lightText,
              !_.isUndefined(font) && font.fontRegular,
            ]}
            text={formattedInvoiceNumber}
          />
        </View>
      </View>
      <View>
        <ShimmerText
          ref={ref3}
          shimmerStyle={styles.shimmer20}
          textStyle={[styles.lightText, !_.isUndefined(font) && font.fontLight]}
          text={moment(date).format('Do MMM YY')}
        />
        <ShimmerText
          ref={ref4}
          shimmerStyle={styles.shimmer20}
          textStyle={[styles.lightText, !_.isUndefined(font) && font.fontLight]}
          text={days}
        />
      </View>
    </TouchableOpacity>
  );
};

export default memo(InvoiceItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    backgroundColor: colors.charlestonGrey.color,
    marginBottom: hp(2),
    padding: hp(2.6),
    borderRadius: 10,
  },
  rowCenterAlign: { flexDirection: 'row', alignItems: 'center' },
  checkbox: {
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.davysGrey.color,
    height: hp(3.5),
    width: wp(6.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(5.3),
  },
  amount: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 28,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  shimmer30: {
    width: wp(30),
    marginVertical: hp(0.5),
  },
  shimmer20: {
    width: wp(20),
    marginVertical: hp(0.5),
  },
  shimmer40: {
    width: wp(40),
    marginVertical: hp(0.5),
  },
  shimmerView: { height: hp(3.5), marginRight: wp(5.3) },
});
