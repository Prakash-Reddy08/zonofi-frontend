import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  ChannelInfo,
  ContactButton,
  SVGS,
  Strings,
  ThreadDetailSection,
  TopHeader,
  colors,
  formatAddress,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';

interface SellerCustomerDetailScreenProps {
  navigation: any;
}

export const SellerCustomerDetailScreen: React.FC<
  SellerCustomerDetailScreenProps
> = ({ navigation }) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);

  const onGoBack = () => {
    navigation.canGoBack && navigation.goBack();
  };

  const options = ['call', 'message'];

  const FirmDetailsObj = [
    {
      leftIcon: <SVGS.FirmName />,
      descText: Strings.FIRM_DETAILS,
      onPress: () => {},
      showRightIcon: true,
    },
  ];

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
      onPress: () => {},
      showRightIcon: false,
    },
  ];

  const CfsDivisions =
    !isEmpty(getSellerCustomer.cfa) &&
    !isEmpty(getSellerCustomer.cfa[0]) &&
    !isEmpty(getSellerCustomer.cfa[0].divisions)
      ? getSellerCustomer.cfa[0].divisions.map((division) => ({
          code: `#${division.code}`,
          id: division.id,
          isActive: division.isActive,
          name: division.name,
        }))
      : [];

  const mappedCfsDivisions = CfsDivisions.map((division) => ({
    leftIcon: (
      <Avatar
        size={42}
        title={division.name}
        styles={{ marginHorizontal: 0 }}
      />
    ),
    descText: division.name,
    subDescText: division.code ?? '',
    onPress: () => {},
    showRightIcon: false,
  }));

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
        contentContainerStyle={[globalStyles.mT10]}
      >
        <ChannelInfo
          channelName={getSellerCustomer?.companyName}
          profilePic={getSellerCustomer?.profilePic}
          address={formatAddress(getSellerCustomer?.physicalAddress)}
          distributorCode={getSellerCustomer?.distributorCode}
          userStatus={getSellerCustomer?.invite?.status}
          isActive={getSellerCustomer?.invite?.isActive}
        />

        <ContactButton
          //@ts-ignore
          options={options}
          onPressCall={() => {}}
          onPressMessage={() => {}}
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
              {"ASSIGNED CFA'S"}
            </Text>
            <ThreadDetailSection items={mappedCfsDivisions} />
          </>
        )}
        <ThreadDetailSection items={BottomOptionObj} />
      </ScrollView>
    </View>
  );
};
