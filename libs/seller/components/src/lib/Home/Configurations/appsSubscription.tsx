import {
  Environment,
  LinearGradientCard,
  ThemeContext,
  getConfigValue,
  launchWhatsAppSignup,
} from '@zonofi/shared';
import React, { useContext, useEffect } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  Text,
  ScrollView,
  View,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyUserSubscriptionQuery,
  useSubscribeAppMutation,
  APP_IDS,
} from '@zonofi/seller-rtk-store';
import { AppItem } from './appItem';

interface AppsSubscriptionProps {}

export const AppsSubscription: React.FC<AppsSubscriptionProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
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

  const WhatsappEmbedSignUp = () => {
    return (
      <>
        <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          Whatsapp authentication
        </Text>
        <Text
          style={{
            color: '#808285',
            fontSize: 14,
            marginTop: 2,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          Let's start taking orders from customers through whatsapp
        </Text>
        <TouchableOpacity onPress={launchWhatsAppSignup} style={styles.button}>
          <Text numberOfLines={1} style={styles.buttonText}>
            Login with Facebook
          </Text>
        </TouchableOpacity>
      </>
    );
  };
  return (
    <LinearGradientCard cardStyle={[styles.cardStyle]}>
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
        In order to enable or disable APP modules for CFA and Distributors.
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
              width: '100%',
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
        <WhatsappEmbedSignUp />
      </ScrollView>
    </LinearGradientCard>
  );
};

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: 10,
    paddingTop: 20,
    paddingHorizontal: 20,
    width: '98.6%',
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
  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '10px',
    backgroundColor: '#1877f2',
    border: '0',
    borderRadius: '4px',
    cursor: 'pointer',
    height: '40px',
    width: '200px',
    padding: '0 24px',
  },
  buttonText: {
    color: '#fff',
    fontFamily: 'Helvetica, Arial, sans-serif',
    fontSize: '16px',
    fontWeight: 'bold',
  },
});
