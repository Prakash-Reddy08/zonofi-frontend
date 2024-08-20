import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';
import { View, Text } from 'react-native';
import { Divider } from 'react-native-paper';

export const SendLedgerScreen: React.FC<
  SellerActionStackNavProps<'SendLedgerScreen'>
> = ({ navigation, route }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_LEDGER}
        onGoBack={navigation.canGoBack() && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            globalStyles.pH16,
            {
              color: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          {Strings.CHANGE}
        </Text>
      </View>

      <View style={[globalStyles.p16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          {Strings.Transactions}
        </Text>
      </View>
    </View>
  );
};
