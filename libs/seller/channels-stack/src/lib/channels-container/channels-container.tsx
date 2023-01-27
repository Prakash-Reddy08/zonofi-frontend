import React, { useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  Text,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { List, useTheme } from 'react-native-paper';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import {
  getAllChannels,
  getWorkspace,
  useLazyGetCustomerGroupChannelsQuery,
  getCustomerChannelGroups,
  unreadMessegeCountMyChannels,
  unreadMessegeCountCustomerChannelsHeader,
  getLinkedWorkspaces,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { ChannelList } from '../channel-list/channel-list';
import _ from 'lodash';
import moment from 'moment';
import { AlertMessage, LoadingSpinner, Strings } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import CustomerChannels from '../customerChannels/customer-Channels';
import { FloatingAction } from 'react-native-floating-action';
import {
  SceneMap,
  TabBar,
  TabBarIndicator,
  TabBarItem,
  TabView,
} from 'react-native-tab-view';
import LinkedWorkspaceChannelList from '../linkedWorkspaceChannelList/linked-workspace-channelList';
import ChannelHeader from '../channel-header/channel-header';

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

export const ChannelsContainer = ({ navigation, setOpenChannelModal }) => {
  // const navigation = useNavigation();
  const isWeb = Platform.OS === 'web';
  const theme = useTheme();
  const { fonts } = theme;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const channels = useAppSelector(getAllChannels);
  const workspaceData = useAppSelector(getWorkspace);
  const principalGroupChannels = useAppSelector(getLinkedWorkspaces);
  const customerGroupChannels = useAppSelector(getCustomerChannelGroups);
  const [fetchCustomerGroups, customerGroupResponse] =
    useLazyGetCustomerGroupChannelsQuery();
  const { updateUnreadMessageCounts } = usePubNubService();

  React.useEffect(() => {
    if (customerGroupResponse?.isSuccess) {
      updateUnreadMessageCounts();
    }
  }, [customerGroupResponse]);

  const toggleAccordionGroupIcon = (isExpanded: boolean) => {
    return isExpanded ? (
      <Icon
        type="feather"
        name="minus"
        size={28}
        color="#9295a5"
        style={{ marginRight: 8 }}
      />
    ) : (
      <Icon
        type="ionicon"
        name="add-outline"
        size={30}
        color="#fff"
        style={{ marginRight: 5 }}
      />
    );
  };

  const actions = [
    // {
    //   icon: (
    //     <Icon
    //       type="ionicon"
    //       name="chatbox-ellipses-outline"
    //       size={22}
    //       color="#fff"
    //     />
    //   ),
    //   name: 'chat',
    //   text: 'New Chat',
    //   position: 1,
    //   color: '#e85b49',
    //   buttonSize: 40,
    //   textStyle: [{ color: colors.white.color }, fonts.semiBold],
    //   textBackground: '#24252e',
    // },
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
      //TO-DO
      //@ts-ignore
      textStyle: [{ color: colors.white.color }, fonts.semiBold],
      textBackground: '#24252e',
      color: '#137fb7',
      buttonSize: 40,
    },
  ];

  React.useEffect(() => {
    fetchCustomerGroups({
      workspaceId: workspaceData?.id,
    });
  }, [workspaceData]);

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

  const renderMyChannels = () => {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 10, marginBottom: 10 }}
      >
        {getChannels(ChannelType.MyChannels).map((channel, index) => {
          return <View>{<ChannelList key={index} channel={channel} />}</View>;
        })}
      </ScrollView>
    );
  };

  const renderPrincipalChannels = () => {
    return (
      <View style={{ marginTop: 20, marginBottom: 10 }}>
        {!_.isEmpty(principalGroupChannels) ? (
          principalGroupChannels.map((principal, index) => {
            return (
              <LinkedWorkspaceChannelList
                key={index}
                index={index}
                item={principal}
                forward={false}
              />
            );
          })
        ) : (
          <View style={styles.notFoundContainer}>
            <Text style={styles.notFoundTextStyle}>
              {Strings.NO_PRINCIPAL_FOUND}
            </Text>
          </View>
        )}
      </View>
    );
  };

  const renderCustomerChannel = () => {
    return (
      <ScrollView style={{ marginTop: 20 }}>
        {!_.isEmpty(customerGroupChannels) ? (
          customerGroupChannels?.map((group, index) => {
            if (!_.isEmpty(group?.channels))
              return (
                <CustomerChannels
                  key={index}
                  index={index}
                  item={group}
                  forward={true}
                />
              );
          })
        ) : (
          <View style={styles.notFoundContainer}>
            <Text style={styles.notFoundTextStyle}>
              {Strings.NO_CUSTOMER_FOUND}
            </Text>
          </View>
        )}
      </ScrollView>
    );
  };

  const getUnReadMessageCount = (channelType: ChannelType) => {
    return (
      channelHeaderCount(channelType) > 0 && (
        <View style={styles.unreadmsgCountView}>
          <Text
            style={[
              theme.fonts.regular,
              theme.fonts.thin,
              {
                color: theme.colors.primary,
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
        color={floatingIcon ? '#4a4c58' : '#e85b49'}
        iconWidth={floatingIcon ? 22 : 20}
        overlayColor="rgba(37,38,48, 0.5)"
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
            backgroundColor: '#34353e',
            borderRadius: 6,
            alignItems: 'center',
            justifyContent: 'center',
            height: 30,
          }}
        >
          <Text
            style={[
              fonts.regular,
              {
                color: 'white',
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            Create New
          </Text>
        </TouchableOpacity>
      );
    }
  };
  const MyChannels = () => <>{renderMyChannels()}</>;

  const PrincipalChannels = () => <>{renderPrincipalChannels()}</>;

  const CustomerChannel = () => <>{renderCustomerChannel()}</>;
  const renderScene = SceneMap({
    first: MyChannels,
    second: PrincipalChannels,
    third: CustomerChannel,
  });
  const [index, setIndex] = React.useState(0);
  const [routes, setRoutes] = React.useState([
    { key: 'first', title: 'My Channels' },
    { key: 'second', title: 'Principal' },
    { key: 'third', title: 'Customer' },
  ]);

  React?.useEffect(() => {
    if (customerGroupResponse?.isSuccess) {
      setRoutes(
        _.isEmpty(customerGroupChannels)
          ? [
              { key: 'first', title: 'My Channels' },
              { key: 'second', title: 'Principal' },
            ]
          : [
              { key: 'first', title: 'My Channels' },
              { key: 'second', title: 'Principal' },
              { key: 'third', title: 'Customer' },
            ]
      );
    }
  }, [customerGroupResponse, customerGroupChannels]);

  const toggleSwitch = (screen) => {
    // switch (screen) {
    //   case 'channels':
    //     //@ts-ignore
    //     navigation.navigate('channels');
    //     break;
    //   case 'thread':
    //   default:
    //     //@ts-ignore
    //     navigation.navigate('threads');
    //     break;
    // }
  };

  return (
    <>
      {!customerGroupResponse.isFetching ? (
        <View style={{ flex: 1 }}>
          {isWeb && (
            <View style={styles.viewSwitcher}>
              <TouchableOpacity
                onPress={() => {
                  toggleSwitch('channels');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    {
                      color: '#e85b49',
                      textTransform: 'capitalize',
                      paddingBottom: 6,
                    },
                  ]}
                >
                  Channels
                </Text>
                {
                  <View
                    style={{
                      width: '100%',
                      height: 3,
                      backgroundColor: '#e85b49',
                      borderRadius: 3,
                    }}
                  />
                }
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  toggleSwitch('thread');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    {
                      color: 'white',
                      textTransform: 'capitalize',
                    },
                  ]}
                >
                  Threads
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {isWeb && renderAddChannelForWeb()}
          {!isWeb && <ChannelHeader user={workspaceData?.spaceName} />}
          {/* <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            renderTabBar={({ jumpTo, layout, navigationState, position }) => (
              <TabBar
                jumpTo={jumpTo}
                layout={layout}
                navigationState={navigationState}
                position={position}
                indicatorStyle={styles.indicatorStyle}
                renderIndicator={(props) => {
                  const width = props.getTabWidth(navigationState.index) - 10;
                  return <TabBarIndicator {...props} width={width} />;
                }}
                renderTabBarItem={(props) => (
                  <TabBarItem
                    {...props}
                    renderLabel={({ focused, route }) => (
                      <Text
                        style={[
                          styles.label,
                          {
                            fontWeight: focused
                              ? fontConfig.default.semiBold.fontWeight
                              : fontConfig.default.regular.fontWeight,
                            color: focused
                              ? colors.mediumAquamarine.color
                              : colors.white.color,
                          },
                        ]}
                        key={route.title}
                      >
                        {route.title}
                        {route.title === 'My Channels' && (
                          <Text>
                            {getUnReadMessageCount(ChannelType.MyChannels)}
                          </Text>
                        )}
                        {route.title === 'Principal' && (
                          <Text>
                            {getUnReadMessageCount(
                              ChannelType.PrincipalChannels
                            )}
                          </Text>
                        )}
                        {route.title === 'Customer' && (
                          <Text>
                            {getUnReadMessageCount(
                              ChannelType.CustomerChannels
                            )}
                          </Text>
                        )}
                      </Text>
                    )}
                  />
                )}
                scrollEnabled={true}
                style={styles.tabBarStyle}
                gap={30}
                tabStyle={styles.tabStyle}
              />
            )}
          /> */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={{ maxHeight: '100vh' }}
          >
            <List.AccordionGroup>
              <List.Accordion
                right={({ isExpanded }) => toggleAccordionGroupIcon(isExpanded)}
                left={({ color }) => (
                  <View>
                    <Text style={styles.accordionTitle}>My Channels</Text>
                  </View>
                )}
                title=""
                id="my_channels"
                style={{ backgroundColor: '#21222b' }}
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
              <List.Accordion
                right={({ isExpanded }) => toggleAccordionGroupIcon(isExpanded)}
                left={({ color }) => (
                  <View>
                    <Text style={styles.accordionTitle}>
                      Principal Channels
                    </Text>
                  </View>
                )}
                title=""
                id="principal_channels"
                style={{ backgroundColor: '#21222b' }}
              >
                <View
                  style={{
                    marginTop: 20,
                    marginBottom: 10,
                    marginHorizontal: 15,
                    paddingLeft: 0,
                  }}
                >
                  {!_.isEmpty(principalGroupChannels) ? (
                    principalGroupChannels.map((principal, index) => {
                      return (
                        <LinkedWorkspaceChannelList
                          key={index}
                          index={index}
                          item={principal}
                          forward={false}
                        />
                      );
                    })
                  ) : (
                    <View style={styles.notFoundContainer}>
                      <Text style={styles.notFoundTextStyle}>
                        {Strings.NO_PRINCIPAL_FOUND}
                      </Text>
                    </View>
                  )}
                </View>
                <View style={styles.dividerLine} />
              </List.Accordion>
              <List.Accordion
                right={({ isExpanded }) => toggleAccordionGroupIcon(isExpanded)}
                left={({ color }) => (
                  <View>
                    <Text style={styles.accordionTitle}>Customer Channels</Text>
                  </View>
                )}
                title=""
                id="customer_channels"
                style={{ backgroundColor: '#21222b' }}
              >
                <View
                  style={{
                    marginTop: 20,
                    marginHorizontal: 15,
                    paddingLeft: 0,
                  }}
                >
                  {!_.isEmpty(customerGroupChannels) ? (
                    customerGroupChannels?.map((group, index) => {
                      if (!_.isEmpty(group?.channels))
                        return (
                          <CustomerChannels
                            key={index}
                            index={index}
                            item={group}
                            forward={true}
                          />
                        );
                    })
                  ) : (
                    <View style={styles.notFoundContainer}>
                      <Text style={styles.notFoundTextStyle}>
                        {Strings.NO_CUSTOMER_FOUND}
                      </Text>
                    </View>
                  )}
                </View>
                <View style={styles.dividerLine} />
              </List.Accordion>
            </List.AccordionGroup>
          </ScrollView>
        </View>
      ) : (
        <LoadingSpinner size={'large'} />
      )}
      {Platform.OS !== 'web' && renderAddChannelForMobile()}
    </>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: '#242031',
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
    backgroundColor: '#34353e',
  },
  viewSwitcher: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    height: '8%',
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  viewSwitcherIcon: {
    borderRadius: 6,
    width: '50%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    color: '#FFFFFF',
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
    backgroundColor: colors.mediumAquamarine.color,
    height: 3,
    left: 15,
    borderRadius: 6,
  },
  tabStyle: {
    width: 'auto',
  },
  tabBarStyle: {
    backgroundColor: colors.richBlack.color,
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
    backgroundColor: '#e85b49',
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
    color: 'white',
    paddingLeft: 10,
    fontWeight: '600',
    fontFamily: 'Fira Sans, sans-serif',
  },
});
