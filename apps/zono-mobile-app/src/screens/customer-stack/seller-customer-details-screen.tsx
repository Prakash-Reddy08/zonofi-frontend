import React, { useEffect, useState } from 'react';
import { ScrollView, View, Linking } from 'react-native';
import {
  dispatch,
  getSellerCustomerDetail,
  getWorkspaceId,
  updateSellerCustomerDetails,
  useAppSelector,
  useGetLoggedInUserType,
  useInActiveCustomerMutation,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import {
  ChannelMmeberInfo,
  ContactButton,
  InviteUserType,
  SVGS,
  Strings,
  Text,
  ThreadDetailSection,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  formatAddress,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { hash } from '@zonofi/common';

interface SellerCustomerDetailScreenProps {
  navigation: any;
}

export const SellerCustomerDetailScreen: React.FC<
  SellerCustomerDetailScreenProps
> = ({ navigation }) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;

  const workspaceId = useAppSelector(getWorkspaceId);
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const [fetchCustomerStatus, fetchCustomerStatusRes] =
    useInActiveCustomerMutation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const loggedInUserType = useGetLoggedInUserType();
  const isNotSales = loggedInUserType !== InviteUserType.SALES_LOWER;
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    setIsEnabled(!getSellerCustomer?.invite?.isActive);
  }, [getSellerCustomer]);

  const onGoBack = React.useCallback(() => {
    if (!isEnabled) {
      navigation.canGoBack() && navigation.goBack();
    } else {
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
        screen: ZONOAPPROUTES.CUSTOMERS_SCREEN,
      });
    }
  }, [isEnabled]);
  const options = ['call', 'message'];

  const FirmDetailsObj = [
    {
      leftIcon: <SVGS.FirmName />,
      descText: Strings.FIRM_DETAILS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
          screen: ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN,
          params: {
            inviteId: getSellerCustomer?.inviteId,
          },
        });
      },
      showRightIcon: true,
    },
  ];

  const fetchCustomerStatusApi = () => {
    fetchCustomerStatus({
      workspaceId: getSellerCustomer?.inviteId,
      isActive: isEnabled,
    }).unwrap();
  };

  const BottomOptionObj = [
    {
      leftIcon: (
        <Icon
          type={'material-community'}
          name={'lock-outline'}
          size={24}
          color={colors['lightTheme'].black}
        />
      ),
      descText: Strings.LOCK_USER,
      onPress: () => {
        fetchCustomerStatusApi();
      },
      showRightIcon: false,
      showRightSwiper: true,
      isEnabled: isEnabled,
      onSwitchChange: () => {
        fetchCustomerStatusApi();
      },
    },
  ];

  useEffect(() => {
    if (fetchCustomerStatusRes.isSuccess) {
      setIsEnabled(!isEnabled);
      getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: String(getSellerCustomer?.inviteId),
        includeInactive: true,
        includeCFA: true,
      })
        .unwrap()
        .then((data) => {
          dispatch(updateSellerCustomerDetails(data));
        });
    }
  }, [fetchCustomerStatusRes]);

  const CfsDivisions =
    !isEmpty(getSellerCustomer?.cfa) && !isEmpty(getSellerCustomer?.cfa[0])
      ? getSellerCustomer?.cfa?.map((division) => ({
          code: `#${division.cfaCode}` ?? 'N.A',
          id: division.id,
          name: division.name,
        }))
      : [];

  const mappedCfsDivisions =
    CfsDivisions && CfsDivisions.length > 0
      ? CfsDivisions?.map((division) => {
          const bgColor = backGrounds[hash(division.name, backGrounds.length)];
          return {
            leftIcon: (
              <View
                style={[
                  globalStyles.borderRd100,
                  globalStyles.alCentJcCenter,
                  globalStyles.WH36,
                  {
                    backgroundColor: bgColor,
                  },
                ]}
              >
                <SVGS.CFASLocation />
              </View>
            ),
            descText: division.name,
            subDescText: division.code ?? '',
            onPress: () => {},
            showRightIcon: false,
          };
        })
      : [];

  const openDailPaid = () => {
    Linking.openURL(`tel:${getSellerCustomer?.telephone?.slice(3) || ''}`);
  };

  const onPressMessage = () => {
    Linking.openURL(`sms:${getSellerCustomer?.telephone?.slice(3) || ''}`);
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText={Strings.CUSTOMER_DETAILS} onGoBack={onGoBack} />
      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pV10]}
      >
        <ChannelMmeberInfo
          channelName={getSellerCustomer?.companyName}
          profilePic={getSellerCustomer?.profilePic}
          address={formatAddress(getSellerCustomer?.physicalAddress)}
          distributorCode={getSellerCustomer?.distributorCode}
          userStatus={getSellerCustomer?.invite?.status}
          isActive={getSellerCustomer?.invite?.isActive}
        />
        {isEmpty(getSellerCustomer) ? (
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              {
                color: colors['lightTheme'].secondaryBlack,
                textAlign: 'center',
              },
            ]}
          >
            {Strings.NO_CUSTOMER_DETAILS}
          </Text>
        ) : (
          <>
            <ContactButton
              //@ts-ignore
              options={options}
              onPressCall={openDailPaid}
              onPressMessage={onPressMessage}
            />
            <ThreadDetailSection items={FirmDetailsObj} />
            {!isEmpty(mappedCfsDivisions) && (
              <>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    globalStyles.mT24,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                >
                  {Strings.ASSIGNED_CFA}
                </Text>
                <ThreadDetailSection
                  items={mappedCfsDivisions}
                  showAll={'always'}
                />
              </>
            )}
            {isNotSales && <ThreadDetailSection items={BottomOptionObj} />}
          </>
        )}
      </ScrollView>
    </View>
  );
};
