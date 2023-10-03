import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, ScrollView, View, ActivityIndicator } from 'react-native';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyUserSubscriptionQuery,
  useSubscribeAppMutation,
  APP_IDS,
} from '@zonofi/seller-rtk-store';
import { AppItem } from './appItem';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface AppsSubscriptionProps {}

export const AppsSubscription: React.FC<AppsSubscriptionProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getAppSubscriptions, appSubscriptionResponse] =
    useLazyUserSubscriptionQuery();

  useEffect(() => {
    getAppSubscriptions({ workspaceId });
  }, []);

  const getDiscription = (val: APP_IDS) => {
    switch (val) {
      case APP_IDS.LEDGERS_APP:
        return 'CFA And Distributor ledger view';
      case APP_IDS.CLAIM_APP:
        return 'Allows CFA And Distributor to create returns';
      case APP_IDS.ORDERS_APP:
        return 'Allows CFA And Distributor to create orders';
      case APP_IDS.PRODUCT_APP:
        return 'Enable / Disable of products will also impact Schemes, Orders and Returns.';
      case APP_IDS.SCHEME_APP:
        return 'When Schemes is disabled with respective functionalities can not be accessed';
      default:
        return '';
    }
  };

  const width =  loggedInUserType === 'distributor' ? '98.6%' : '83.5%'
  const marginTop =  loggedInUserType === 'distributor' ? 0 : 20
  const height = loggedInUserType === 'distributor' ? '99%' : '96%'

  return (
    <LinearGradientCard cardStyle={[styles.cardStyle, {width, marginTop, height}]}>
      <Text
        style={[
          {
            fontSize: 16,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        Apps Subscription
      </Text>
      <Text
        style={{
          color: theme.enableEdit ? theme.text.primary : '#808285',
          fontSize: 14,
          marginTop: 2,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        In order to unable or disable APP modules for CFA and Distributors.
      </Text>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        contentContainerStyle={[styles.container]}
        scrollEnabled={true}
      >
        <View
          style={[
            styles.appContainer,
            {
              width: loggedInUserType === 'distributor' ? '100%' : '98%',
              borderColor: theme.enableEdit ? theme.input.border : '#DFE0E0',
              height: 72.8 * appSubscriptionResponse?.data?.length,
            },
          ]}
        >
          {appSubscriptionResponse?.isLoading ? (
            <View style={{ flex: 1, height: '100vh' }}>
              <ActivityIndicator
                color={'#9295A5'}
                animating
                size={'large'}
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              />
            </View>
          ) : (
            appSubscriptionResponse?.data?.map((x) => (
              <AppItem
                setAppSubscription={() => getAppSubscriptions({ workspaceId })}
                appSubscription={x?.isAvailable}
                appName={x?.appId === APP_IDS.CLAIM_APP ? 'Returns' : x?.name}
                appDiscription={getDiscription(x?.appId)}
                isEnterField={false}
                appId={x?.appId}
              />
            ))
          )}
        </View>
      </ScrollView>
    </LinearGradientCard>
  );
};

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: 20,
    paddingTop: 20,
    paddingHorizontal: 20,
    width: '83.5%',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
  container: {
    height: '100%',
  },
  appContainer: {
    // height: 364,
    marginTop: 20,
    width: '100%',
    display: 'flex',
    borderRadius: 4,
    borderColor: '#DFE0E0',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderStyle: 'solid',
    marginBottom: 20,
  },
});
