import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
  RewardEntity,
  UrlParamKeys,
  usePubNubService,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import {
  CashBackCard,
  PaymentSuccessCard,
  RedeemNowCard,
  VacationCard,
} from '@zonofi/zono-money-payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { usePubNub } from 'pubnub-react';
import {
  isGuestAuthenticated,
  getUserData,
  store,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface PaymentSuccessScreenProps {}

export const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const order_id = searchParams.get(UrlParamKeys.ORDER_ID);
  const navigate = useNavigate();
  const isGuestUserAuthenticated = useAppSelector(isGuestAuthenticated);

  const navigateToPaymentScreen = (paymentRequestId?: string) => {
    navigate(
      `${WEBROUTES.PAYMENT_SCREEN}?paymentRequestId=${paymentRequestId}`
    );
  };

  const navigateToAddBankAccountScreen = () => {
    navigate(WEBROUTES.ADD_BANK_DETAILS_SCREEN);
  };

  const navigateToDownloadReceipt = (paymentId?: string | null) => {
    navigate(`${WEBROUTES.DOWNLOAD_RECEIPT}/${paymentId}`);
  };

  const navigateToOffersScreen = () => {
    navigate(WEBROUTES.OFFERS);
  };

  const navigateToVendorScreen = () => {
    navigate(WEBROUTES.VENDOR_SCREEN);
  };

  const [pubNubResponse] = usePubNubService();
  const [rewards, setRewards] = useState({ coins: 0, cashback: 0 });
  const pubnub = usePubNub();
  const user = getUserData(store.getState());
  const channel = `${user.id}_zonofi_alerts`;

  useEffect(() => {
    if (pubNubResponse && pubNubResponse?.data) {
      if (pubNubResponse.entity === RewardEntity.COINS)
        setRewards((rewards) => ({
          ...rewards,
          coins: pubNubResponse.data.amount,
        }));
      else
        setRewards((rewards) => ({
          ...rewards,
          cashback: pubNubResponse.data.amount,
        }));
    } else {
      fetchPubNubPayload();
    }
  }, [pubNubResponse]);

  const fetchPubNubPayload = () => {
    pubnub.fetchMessages(
      {
        channels: [channel],
        count: 2,
      },
      (status: any, response: { channels: { [x: string]: any[] } }) => {
        !_.isEmpty(response.channels) &&
          response.channels[channel].map(
            (item: {
              message: {
                pn_gcm: {
                  android: {
                    data: { entity: RewardEntity; data: { amount: any } };
                  };
                };
              };
            }) => {
              if (item.message.pn_gcm.android.data) {
                if (
                  item.message.pn_gcm.android.data.entity === RewardEntity.COINS
                ) {
                  setRewards((rewards) => ({
                    ...rewards,
                    coins: item.message.pn_gcm.android.data.data.amount,
                  }));
                } else {
                  setRewards((rewards) => ({
                    ...rewards,
                    cashback: item.message.pn_gcm.android.data.data.amount,
                  }));
                }
              }
            }
          );
      }
    );
  };

  return (
    <LinearBackgroundWrapper allowBack={false} headerShown={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <PaymentSuccessCard
          paymentId={order_id}
          navigateToPaymentScreen={(paymentRequestId) =>
            navigateToPaymentScreen(paymentRequestId)
          }
          navigateToVendorScreen={navigateToVendorScreen}
          navigateToDownloadReceipt={(paymentId) =>
            navigateToDownloadReceipt(paymentId)
          }
        />
        {!isGuestUserAuthenticated && (
          <CashBackCard
            cashBackReceived={rewards?.cashback}
            navigateToAddBankAccount={navigateToAddBankAccountScreen}
          />
        )}
        {rewards?.coins && (
          <RedeemNowCard
            triggerNavigation={navigateToOffersScreen}
            coinsReceived={rewards?.coins}
          />
        )}
        <VacationCard />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    marginBottom: hp('12%'),
  },
});
