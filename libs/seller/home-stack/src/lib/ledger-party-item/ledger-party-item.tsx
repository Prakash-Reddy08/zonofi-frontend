import {
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
} from '@zonofi/zono-money-helpers';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Avatar } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface LedgerPartyItemProps {
  customerName: string;
  id: string;
  navigate: (id: string) => void;
  isLoading?: boolean;
}

export const LedgerPartyItem: React.FC<LedgerPartyItemProps> = ({
  customerName,
  id,
  navigate,
  isLoading = false,
}) => {
  const viewRef = React.useRef<ShimmerRefObject>(null);
  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        viewRef.current?.show();
        contentRef.current?.show();
      } else {
        viewRef.current?.hide();
        contentRef.current?.hide();
      }
    }, 1200);
  }, [isLoading]);

  return (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp(1),
      }}
      onPress={() => navigate(id)}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <ShimmerView
          ref={viewRef}
          shimmerStyle={{
            marginVertical: hp(0.5),
            width: wp(10),
            height: wp(10),
            borderRadius: wp(5),
          }}
          style={{ paddingRight: wp(2) }}
        >
          <Avatar title={customerName} />
        </ShimmerView>
        <ShimmerText
          ref={contentRef}
          text={customerName}
          textStyle={{
            ...fontConfig.default.semiBold,
            fontSize: 18,
            color: colors.white.color,
          }}
          shimmerStyle={{ width: wp(50), marginVertical: hp(0.5) }}
        />
      </View>
      <Icon
        name="chevron-right"
        type="feather"
        size={24}
        color={colors.manatee.color}
        style={{ marginRight: wp(3) }}
      />
    </TouchableOpacity>
  );
};

export default LedgerPartyItem;
