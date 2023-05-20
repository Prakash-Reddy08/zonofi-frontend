import React, { useContext } from 'react';
import { StyleSheet, Text, View, Image} from 'react-native';
import CustomAvatar from '../../custom-avatar';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { 
  dispatch,
  updateSelectedPrincipal,
  Principal,
  CustomerSummaryResponse
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { colors, currencyFormat, fontConfig } from '@zonofi/shared';
import { Divider } from 'react-native-paper';

interface principalCardProps {
  navigateTo: (screen: string, params: any) => void;
  principal: Principal;
  summary: CustomerSummaryResponse | undefined;
  isLoading?: boolean;
}

export const PrincipalCard = (props: principalCardProps) => {
  const {navigateTo, principal, summary} = props
  const imageChar = (name: string) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };
  
  const currentTheme = useContext(ThemeContext);
  //@ts-ignore
  const { theme } = currentTheme;
  const updateSelectedPrincipalData = () => {
    dispatch(
      updateSelectedPrincipal({
        customerName: principal.spaceName,
        id: principal.id,
        inviteId: principal.inviteId,
        principalWorkspaceId: principal.principalWorkspaceId,
        spaceName: principal.spaceName,
        workspaceId: principal?.clientWorkspaceId,
      })
    );
  };

  const renderInfo = (text: string, value: number, isAmount?: boolean) => {
    return (
      <View
        style={[
          styles.infoCard,
          { backgroundColor: theme.principalSelection.foreground },
        ]}
      >
        <Text
          style={[
            styles.infoTextBold,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
          ]}
        >
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
        <Text
          style={[
            styles.infoTextLight,
            { fontFamily: theme.fontConfig.bold.fontFamily },
          ]}
        >
          {text}
        </Text>
      </View>
    );
  };

  const renderCard = (text: string, isActive?: boolean) => {
    const active = isActive ?? true;
    return (
      <View
        style={[
          styles.card,
          { backgroundColor: theme.principalSelection.foreground },
        ]}
      >
        <Text
          style={[
            {
              color: active ? theme.text.primary : colors.manatee.color,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
            styles.cardText,
          ]}
        >{`# ${text}`}</Text>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.principalSelection.background,
          borderColor: theme.principalSelection.border,
        },
      ]}
    >
      <TouchableOpacity
        style={[
          styles.headerContainer,
          {
            backgroundColor: theme.principalSelection.header,
            borderBottomColor: theme.principalSelection.border,
            borderBottomWidth: 1,
          },
        ]}
        onPress={() => {
          updateSelectedPrincipalData();
          //@ts-ignore
          navigateTo();
        }}
      >
        <View style={styles.rowCenter}>
        {principal?.profilePic?.length > 0 ? (
            <Image
              source={{ uri: principal?.profilePic }}
              style={{
                width: 40,
                height: 40,
                borderRadius: 30,
                marginRight: 8,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          ) : (
            <CustomAvatar
              style={{
                width: 40,
                height: 40,
                borderRadius: 30,
                marginRight: 8,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              userName={principal?.spaceName ?? 'Unknown'}
              source={''}
              title={imageChar(principal?.spaceName ?? 'Unknown')}
            />
          )}
          <View>
            <Text
              style={[
                styles.headerText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {principal?.spaceName ?? 'Unknown'}
            </Text>
              <Text
                style={[
                  styles.tagText,
                  {
                    color: theme.principalSelection.text,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                  },
                ]}
              >
                -
              </Text>
          </View>
        </View>
        <Icon
          type={'entypo'}
          name={'dots-three-vertical'}
          color={colors.manatee.color}
          size={18}
        />
      </TouchableOpacity>
      <View style={styles.infoContainer}>
        {renderInfo('Total Orders In 30 Days', summary?.totalOrders ?? 0)}
        {renderInfo(
          'Orders To Be Delivered',
          summary?.pendingDeliveryOrders ?? 0
        )}
        {renderInfo('Current Outstanding', summary?.outstandingAmt ?? 0)}
      </View>
      <View style={styles.midContainer}>
        <Divider
          style={[
            styles.divider,
            { backgroundColor: theme.principalSelection.divider },
          ]}
        />
        <Text
          style={[
            styles.mediumTxt,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
          ]}
        >
          {`Company Credit Limit ${currencyFormat.format(1326)}`}
        </Text>
        <Divider
          style={[
            styles.divider,
            { backgroundColor: theme.principalSelection.divider },
          ]}
        />
      </View>
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.principalSelection.footer,
            borderColor: theme.principalSelection.border,
          },
        ]}
      >
        <View style={{ width: '32%' }}>
          {renderCard('Orders')}
          {renderCard('Promotions')}
        </View>
        <View style={{ width: '32%' }}>
          {renderCard('Ledgers')}
          {renderCard('Tickets')}
        </View>
        <View style={{ width: '32%' }}>
          {renderCard('Products')}
          {renderCard('Claims')}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    borderWidth: 1,
  },
  headerContainer: {
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingHorizontal: '2%',
    paddingVertical: '3%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  headerText: {
    fontSize: 18,
    lineHeight: 21,
  },
  tagContainer: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 2,
    borderRadius: 4,
    width: 'fit-content',
  },
  tagText: {
    fontSize: 12,
    letterSpacing: 1.2,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    paddingVertical: '3%',
  },
  infoCard: {
    borderRadius: 4,
    padding: '2%',
    width: '30%',
  },
  infoTextBold: {
    fontSize: 20,
  },
  infoTextLight: {
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  card: {
    borderRadius: 4,
    paddingHorizontal: '2%',
    paddingVertical: '1%',
    marginVertical: '3%',
    height: '5%',
  },
  cardText: {
    fontSize: 13,
  },
  midContainer: { paddingHorizontal: '5%', justifyContent: 'center' },
  divider: {
    height: 2,
  },
  mediumTxt: {
    fontSize: 12,
    letterSpacing: 0.12,
    textAlign: 'center',
    paddingVertical: '2%',
  },
  footer: {
    borderRadius: 5,
    borderWidth: 1,
    marginHorizontal: '5%',
    marginVertical: '3%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
});

export default PrincipalCard;
