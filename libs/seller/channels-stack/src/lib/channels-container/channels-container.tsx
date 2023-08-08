import { AlertMessage, LoadingSpinner, colors } from '@zonofi/shared';
import { ChatHeader, Conversation } from '@zonofi/seller-chats-stack';
import { List } from 'react-native-paper';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Principal,
  getAllChannels,
  getChannelById,
  getCustomerChannelGroups,
  getLinkedWorkspaces,
  getUserData,
  getWorkspace,
  getWorkspaces,
  unreadMessegeCountCustomerChannelsHeader,
  unreadMessegeCountMyChannels,
  useLazyGetCustomerGroupChannelsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useState, useContext } from 'react';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';

import ChannelHeader from '../channel-header/channel-header';
import { ChannelList } from '../channel-list/channel-list';
import CustomerChannels from '../customerChannels/customer-Channels';
import { FloatingAction } from 'react-native-floating-action';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import LinkedWorkspaceChannelList from '../linkedWorkspaceChannelList/linked-workspace-channelList';
import _ from 'lodash';
import { fontConfig } from '@zonofi/seller-design-system';
import moment from 'moment';

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

interface ChannelsContainerProps {
  setForwardModal?: any;
  setOpenDetails: (state: boolean) => void;
  navigate?: () => void;
  channelID: string;
  navigateToChannelDetailsScreen: () => void;
  navigateToOrdersScreen: () => void;
  navigateToClaimsScreen: () => void;
  setOpenChannelModal: (val: boolean) => void;
  selectedChannelWorkspaceId?: string;
}

export const ChannelsContainer: React.FC<ChannelsContainerProps> = ({
  setOpenChannelModal,
  setForwardModal,
  setOpenDetails,
  channelID,
  navigateToChannelDetailsScreen,
  navigateToOrdersScreen,
  navigateToClaimsScreen,
  selectedChannelWorkspaceId,
}) => {
  const isWeb = Platform.OS === 'web';
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const { fonts } = theme;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const workspaceData = useAppSelector(getWorkspace);
  const [expandedId, setExpandedId] = React.useState('my_channels');
  const onAccordionPress = (newExpandedId: string) =>
    expandedId === newExpandedId
      ? setExpandedId('')
      : setExpandedId(newExpandedId);

  let channels = useAppSelector(getAllChannels);
  channels = selectedChannelWorkspaceId
    ? channels?.filter((x) => x.workspaceId === selectedChannelWorkspaceId)
    : channels?.filter((x) => x.workspaceId === workspaceData?.id);

  const principalGroupChannels = useAppSelector(getLinkedWorkspaces);
  const customerGroupChannels = useAppSelector(getCustomerChannelGroups);
  const [fetchCustomerGroups, customerGroupResponse] =
    useLazyGetCustomerGroupChannelsQuery();
  const { updateUnreadMessageCounts } = usePubNubService();
  const [channel, setChannel] = useState(getChannelById(channelID));
  const user = useAppSelector(getUserData);
  const workspaces = useAppSelector(getWorkspaces);

  const [principalChannels, setPrincipalChannels] = useState<Principal[]>(
    principalGroupChannels
  );

  React.useEffect(() => {
    setChannel(getChannelById(channelID));
  }, [channelID]);

  React.useEffect(() => {
    if (customerGroupResponse?.isSuccess) {
      updateUnreadMessageCounts();
    }
  }, [customerGroupResponse]);

  React?.useEffect(() => {
    if (selectedChannelWorkspaceId) {
      if (
        channel?.workspaceId &&
        channel?.workspaceId !== selectedChannelWorkspaceId
      )
        setChannel(
          getChannelById(
            channels?.find((x) => x?.channelName === 'General')?.id ||
            channels[0]?.id
          )
        );
    }
    setPrincipalChannels(
      workspaces.find((x) => x.id === selectedChannelWorkspaceId)?.principal ??
      []
    );
  }, [selectedChannelWorkspaceId]);

  const toggleAccordionGroupIcon = (isExpanded: boolean) => {
    return isExpanded ? (
      <Icon
        type="feather"
        name="minus"
        size={28}
        color={theme.communication.accordionIcon}
        style={{ marginRight: 8 }}
      />
    ) : (
      <Icon
        type="ionicon"
        name="add-outline"
        size={30}
        color={theme.communication.accordionIcon}
        style={{ marginRight: 5 }}
      />
    );
  };

  const actions = [
    {
      icon: (
        <Icon
          type="font-awesome5"
          name="broadcast-tower"
          size={18}
          color="#fff"
        />
      ),
      name: 'channel',
      position: 2,
      text: 'New Channel',
      textStyle: [{ color: colors.white.color }],
      // textBackground: '#24252e',
      color: '#137fb7',
      buttonSize: 40,
    },
  ];

  React.useEffect(() => {
    fetchCustomerGroups({
      workspaceId: selectedChannelWorkspaceId
        ? selectedChannelWorkspaceId
        : workspaceData?.id,
    });
  }, [workspaceData, selectedChannelWorkspaceId]);

  const getChannels = (channelType: ChannelType) => {
    const orderedChannels = _.orderBy(
      channels,
      [
        (channel) => {
          return channel?.unreadMessageCount || 0;
        },
        (channel) => {
          return channel?.latestMessageTime || 0;
        },
        (channel) => {
          return channel?.updatedDate ? moment(channel.updatedDate) : '';
        },
      ],
      ['desc', 'desc', 'desc']
    );

    switch (channelType) {
      case ChannelType.MyChannels:
        return orderedChannels?.filter(
          (x) => x?.channelType === ChannelType.MyChannels
        );
      case ChannelType.PrincipalChannels: {
        return orderedChannels?.filter(
          (x) => x?.channelType === ChannelType.PrincipalChannels
        );
      }
      default:
        return orderedChannels?.filter(
          (x) => x.channelType === ChannelType.CustomerChannels
        );
    }
  };

  const getUnReadMessageCount = (channelType: ChannelType) => {
    console.log(theme, 'current theme')
    return (
      channelHeaderCount(channelType) > 0 && (
        <View style={styles.unreadmsgCountView}>
          <Text
            style={[
              // theme.fonts.regular,
              // theme.fonts.thin,
              {
                // color: theme.colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'center',
                marginLeft: -2,
                marginTop: -1,
              },
            ]}
          >
            {channelHeaderCount(channelType)}
          </Text>
        </View>
      )
    );
  };

  const channelHeaderCount = (channelType: ChannelType) => {
    const data = getChannels(channelType);
    const count = unreadMessegeCountMyChannels(data);
    const customerCount = unreadMessegeCountCustomerChannelsHeader(
      customerGroupChannels
    );
    switch (channelType) {
      case ChannelType.MyChannels:
        return count;
      case ChannelType.PrincipalChannels:
        return count;
      default:
        return customerCount;
    }
  };

  const renderAddChannelForMobile = () => {
    return (
      <FloatingAction
        // color={floatingIcon ? '#4a4c58' : '#e85b49'}
        iconWidth={floatingIcon ? 22 : 20}
        // overlayColor="rgba(37,38,48, 0.5)"
        onPressBackdrop={() => setFloatingIcon(false)}
        onPressMain={() => {
          setFloatingIcon(!floatingIcon);
        }}
        iconHeight={floatingIcon ? 22 : 20}
        actions={actions}
        position="right"
        onPressItem={(name) => {
          setFloatingIcon(!floatingIcon);
          //TO-DO
          //@ts-ignore
          // navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
          //   screen: SELLER_NATIVE_APP_ROUTES.CREATE_CHANNEL_SCREEN,
          // });
        }}
      />
    );
    // }
  };

  const renderAddChannelForWeb = () => {
    if (isWeb) {
      return (
        <TouchableOpacity
          onPress={() => {
            //@ts-ignore
            if (true) {
              setOpenChannelModal(true);
            } else {
              AlertMessage('Alert', 'Only admin can add new channel');
            }
          }}
          style={{
            margin: 20,
            backgroundColor: theme?.communication?.primaryButton?.background,
            borderRadius: 6,
            alignItems: 'center',
            justifyContent: 'center',
            height: 30,
          }}
        >
          {console.log(theme, 'current theme ####')}
          <Text
            style={[
              // fonts.regular,
              {
                color: theme?.communication?.primaryButton?.text,
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            Create New
          </Text>
        </TouchableOpacity>
      );
    } else {
      return null;
    }
  };

  return (
    // <></>
    <View style={[{ backgroundColor: theme.communication.containerBg, }, styles.mainView]}>
      {!customerGroupResponse.isFetching ? (
        <View
          //@ts-ignore
          style={{
            width: '30%',
            borderTopColor: theme.communication.border, borderTopWidth: '4px',
            borderRightColor: theme.communication.border, borderRightWidth: '4px', borderStyle: 'solid',
            borderLeftWidth: '0px', marginLeft: '12px',
            backgroundColor: theme.communication.sideListBackground
          }}>
          {isWeb && renderAddChannelForWeb()}
          {!isWeb && <ChannelHeader user={workspaceData?.spaceName} />}
          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={{ maxHeight: '80vh' }}
          >
            <List.AccordionGroup
              expandedId={expandedId}
              onAccordionPress={onAccordionPress}
            >
              <List.Accordion
                right={({ isExpanded }) => toggleAccordionGroupIcon(isExpanded)}
                left={({ color }) => (
                  <View>
                    <Text style={[{ color: theme.text.primary }, styles.accordionTitle]}>My Channels</Text>
                  </View>
                )}
                title=""
                id="my_channels"
                style={{ backgroundColor: theme.communication.sideListBackground }}
              >
                <View
                  style={{
                    paddingLeft: 15,
                  }}
                >
                  {getChannels(ChannelType.MyChannels).map((channel, index) => {
                    return (
                      <View>
                        {<ChannelList key={index} channel={channel} />}
                      </View>
                    );
                  })}
                </View>
                <View style={styles.dividerLine} />
              </List.Accordion>
              {!_.isEmpty(principalChannels) && (
                <List.Accordion
                  right={({ isExpanded }) =>
                    toggleAccordionGroupIcon(isExpanded)
                  }
                  left={({ color }) => (
                    <View>
                      <Text style={[{ color: theme.text.primary }, styles.accordionTitle]}>
                        Principal Channels
                      </Text>
                    </View>
                  )}
                  title=""
                  id="principal_channels"
                  style={{ backgroundColor: theme.communication.sideListBackground }}
                >
                  <View
                    style={{
                      marginTop: 20,
                      marginBottom: 10,
                      marginHorizontal: 15,
                      paddingLeft: 0,
                    }}
                  >
                    {principalChannels.map((principal, index) => {
                      return (
                        <LinkedWorkspaceChannelList
                          key={index}
                          index={index}
                          item={principal}
                          forward={false}
                        />
                      );
                    })}
                  </View>
                  <View style={styles.dividerLine} />
                </List.Accordion>
              )}
              {!_.isEmpty(customerGroupChannels) && (
                <List.Accordion
                  right={({ isExpanded }) =>
                    toggleAccordionGroupIcon(isExpanded)
                  }
                  left={({ color }) => (
                    <View>
                      <Text style={[{ color: theme.text.primary }, styles.accordionTitle]}>
                        Customer Channels
                      </Text>
                    </View>
                  )}
                  title=""
                  id="customer_channels"
                  style={{ backgroundColor: theme.communication.sideListBackground }}
                >
                  <View
                    style={{
                      marginTop: 20,
                      marginHorizontal: 15,
                      paddingLeft: 0,
                    }}
                  >
                    {customerGroupChannels?.map((group, index) => {

                      return (
                        <CustomerChannels
                          key={index}
                          index={index}
                          item={group}
                          forward={true}
                        />
                      );
                    })}
                  </View>
                  <View style={styles.dividerLine} />
                </List.Accordion>
              )}
            </List.AccordionGroup>
          </ScrollView>
        </View>
      ) : (

        <View style={{ width: '30%' }}>
          <View
            style={{
              borderWidth: 1,
              borderColor: theme?.table?.highlight,
              backgroundColor: theme.table.highlight,
              marginHorizontal: 10,

            }}
          ></View>
          <LoadingSpinner size={'large'} />
        </View>
      )}
      {Platform.OS !== 'web' && renderAddChannelForMobile()}

      <LinearGradient
        colors={Object.values(theme.linearGradient)}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={styles.linearGradStyle}
      >
        {channel && (
          <>
            <ChatHeader
              channel={channel}
              navigateToChannelDetailsScreen={() => {
                navigateToChannelDetailsScreen();
                setOpenDetails(true);
              }}
              navigateToOrders={navigateToOrdersScreen}
              navigateToClaims={navigateToClaimsScreen}
            />


            <Conversation
              user={user}
              channelItem={channel}
              setForwardModal={setForwardModal}
            />
          </>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    height: '100%',
    borderRightWidth: 0,
    zIndex: 1,
    marginTop: '5px'
    // flex: 1
    

  },
  linearGradStyle: {
    // width: '73%',
    // marginTop: '12px',
    height: '95%',
    // backgroundColor: 'black',
  },
  principalDividerLine: {
    height: 2,
    alignItems: 'center',
    justifyContent: 'center',
    width: '96%',
    backgroundColor: '#6C46A8',
    marginTop: 14,
  },
  subViewPrincipal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  principalClickContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainViewPrincipal: {
    // backgroundColor: '#242031',
    borderColor: '#6C46A8',
    width: '100%',
    borderRadius: 6,
    borderWidth: 1,
    paddingLeft: 13,
    marginBottom: 15,
    paddingVertical: 14,
  },
  imageStyle: {
    width: 22,
    height: 22,
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginRight: 10,
  },
  dividerLine: {
    height: 2,
    // marginTop: '5',
    alignItems: 'center',
    justifyContent: 'center',
    width: '85%',
    marginLeft: '7%',
    // backgroundColor: '#34353e',
  },
  customerChannelParentName: {
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  },
  unreadCountMainView: {
    flexDirection: 'row',
  },
  indicatorStyle: {
    // backgroundColor: colors.mediumAquamarine.color,
    height: 3,
    left: 15,
    borderRadius: 6,
  },
  tabStyle: {
    width: 'auto',
  },
  tabBarStyle: {
    // backgroundColor: colors.richBlack.color,
    paddingLeft: 10,
  },
  label: {
    fontFamily: fontConfig.default.semiBold.fontFamily,
    fontSize: 16,
  },
  tabBarView: { flex: 1, backgroundColor: 'transparent' },
  unreadmsgCountView: {
    width: 22,
    height: 22,
    // backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    alignSelf: 'center',
    alignContent: 'flex-end',
    top: 4,
    borderRadius: 71,
  },
  notFoundContainer: {
    marginTop: 120,
  },
  notFoundTextStyle: { color: 'gray', textAlign: 'center' },
  accordionTitle: {
    fontSize: 12,
    paddingLeft: 10,
    fontWeight: '600',
    fontFamily: 'Fira Sans, sans-serif',
  },
});
