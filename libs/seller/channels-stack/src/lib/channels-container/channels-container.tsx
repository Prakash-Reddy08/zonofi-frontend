import React, { useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Avatar, useTheme } from 'react-native-paper';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import {
  getAllChannels,
  getSelectedPrincipal,
  getWorkspace,
  useLazyGetCustomerGroupChannelsQuery,
  getCustomerChannelGroups,
  unreadMessegeCountMyChannels,
  unreadMessegeCountCustomerChannelsHeader,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { ChannelList } from '../channel-list/channel-list';
import _ from 'lodash';
import moment from 'moment';
import { ChannelTitle } from '../channel-title/channel-title';
import { ChannelHeader } from '../channel-header/channel-header';
import { titleTruncate } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import CustomerChannels from '../customerChannels/customer-Channels';
import { FloatingAction } from 'react-native-floating-action';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import {
  SceneMap,
  TabBar,
  TabBarIndicator,
  TabBarItem,
  TabView,
} from 'react-native-tab-view';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import { BottomSheetScrollView } from '@gorhom/bottom-sheet';

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

interface ChannelsContainerProps {}

export const ChannelsContainer: React.FC<ChannelsContainerProps> = ({}) => {
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize } = theme;
  const [selectedChannel, setSelectedChannel] = useState(
    ChannelType.MyChannels
  );
  const [floatingIcon, setFloatingIcon] = useState(false);
  const [selectedPrincipalChannel, setSelectedPrincipalChannel] =
    useState(false);
  const channels = useAppSelector(getAllChannels);
  const workspaceData = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const customerGroupChannels = useAppSelector(getCustomerChannelGroups);
  const [fetchCustomerGroups, customerGroupResponse] =
    useLazyGetCustomerGroupChannelsQuery();
  const { updateUnreadMessageCounts } = usePubNubService();

  React.useEffect(() => {
    if (customerGroupResponse?.isSuccess) {
      updateUnreadMessageCounts();
    }
  }, [customerGroupResponse]);

  const actions = [
    {
      icon: (
        <Icon
          type="ionicon"
          name="chatbox-ellipses-outline"
          size={22}
          color="#fff"
        />
      ),
      name: 'chat',
      text: 'New Chat',
      position: 1,
      color: '#e85b49',
      buttonSize: 40,
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#24252e',
    },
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
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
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
        break;
    }
  };

  const renderMyChannels = () => {
    return (
      <ScrollView style={{ marginTop: 10, marginBottom: 10 }}>
        {getChannels(ChannelType.MyChannels).map((channel, index) => {
          return <View>{<ChannelList key={index} channel={channel} />}</View>;
        })}
      </ScrollView>
    );
  };

  const renderPrincipalChannels = () => {
    return (
      <View style={{ marginTop: 20, marginBottom: 10 }}>
        <View style={styles.mainViewPrincipal}>
          <TouchableOpacity
            style={styles.principalClickContainer}
            onPress={() => {
              setSelectedPrincipalChannel(!selectedPrincipalChannel);
            }}
          >
            <View style={styles.subViewPrincipal}>
              <Avatar.Text
                style={styles.imageStyle}
                label={selectedPrincipal?.spaceName[0] ?? '#'}
                size={20}
              />
              <Text
                style={[
                  styles.customerChannelParentName,
                  {
                    color: 'white',
                  },
                ]}
              >
                {titleTruncate(selectedPrincipal?.spaceName ?? 'Unknown', 43)}
              </Text>
            </View>

            {selectedPrincipalChannel &&
            selectedChannel === ChannelType.PrincipalChannels ? (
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
            )}
          </TouchableOpacity>
=======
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

  const renderChannels = (channelType: ChannelType) => {
    if (channels?.length > 0) {
      return (
        <TouchableOpacity
          style={{ marginHorizontal: 15 }}
          onPress={() => {
            selectedChannel === channelType
              ? setSelectedChannel(ChannelType.NONE)
              : setSelectedChannel(channelType);
          }}
        >
          <ChannelTitle
            forward={undefined}
            title={channelHeader(channelType)}
            unreadCountTotal={channelHeaderCount(channelType)}
            isOpen={selectedChannel === channelType}
          />

          {selectedPrincipalChannel && ChannelType.PrincipalChannels && (
            <>
              <View style={styles.principalDividerLine} />
              {getChannels(ChannelType.PrincipalChannels).map(
                (channel, index) => {
                  return (
                    <View>{<ChannelList key={index} channel={channel} />}</View>
                  );
                }
              )}
            </>
          )}
        </View>
      </View>
    );
  };

  const renderCustomerChannel = () => {
    return (
      <ScrollView style={{ marginTop: 20 }}>
        {customerGroupChannels.length > 0 &&
          customerGroupChannels?.map((group, index) => {
            return (
              <CustomerChannels
                key={index}
                index={index}
                item={group}
                // onChannelPress={onChannelPress}
                // onselectSubGroupId={onselectSubGroupId}
                // setOnSelectSubGroupId={setOnSelectSubGroupId}
                // handleLeaveChannel={handleLeaveChannel}
                // selectedChannelId={selectedChannelId}
                // forward={forward}
                // forwardSelectedChannels={forwardSelectedChannels}
              />
            );
          })}
      </ScrollView>
    );
                })}
              </View>
            )}

          {selectedChannel === channelType &&
            channelType === ChannelType.PrincipalChannels && (
              <View style={{ marginTop: -10, marginBottom: 10 }}>
                <View style={styles.mainViewPrincipal}>
                  <TouchableOpacity
                    style={styles.principalClickContainer}
                    onPress={() => {
                      setSelectedPrincipalChannel(!selectedPrincipalChannel);
                    }}
                  >
                    <View style={styles.subViewPrincipal}>
                      <Avatar.Text
                        style={styles.imageStyle}
                        label={selectedPrincipal?.spaceName[0] ?? '#'}
                        size={20}
                      />
                      <Text
                        style={[
                          styles.customerChannelParentName,
                          {
                            color: 'white',
                          },
                        ]}
                      >
                        {titleTruncate(
                          selectedPrincipal?.spaceName ?? 'Unknown',
                          43
                        )}
                      </Text>

                      {channelHeaderCount(channelType) > 0 && (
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
                      )}
                    </View>

                    {selectedPrincipalChannel &&
                    selectedChannel === ChannelType.PrincipalChannels ? (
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
                    )}
                  </TouchableOpacity>

                  {selectedPrincipalChannel &&
                    selectedChannel === ChannelType.PrincipalChannels && (
                      <>
                        <View style={styles.principalDividerLine} />
                        {getChannels(channelType).map((channel, index) => {
                          return (
                            <View>
                              {<ChannelList key={index} channel={channel} />}
                            </View>
                          );
                        })}
                      </>
                    )}
                </View>
              </View>
            )}
          {selectedChannel === channelType &&
            channelType === ChannelType.CustomerChannels && (
              <View>
                {customerGroupChannels.length > 0 &&
                  customerGroupChannels?.map((group, index) => {
                    return (
                      <CustomerChannels
                        key={index}
                        index={index}
                        item={group}
                        forward={false}
                        // onChannelPress={onChannelPress}
                        // onselectSubGroupId={onselectSubGroupId}
                        // setOnSelectSubGroupId={setOnSelectSubGroupId}
                        // handleLeaveChannel={handleLeaveChannel}
                        // selectedChannelId={selectedChannelId}
                        // forward={forward}
                        // forwardSelectedChannels={forwardSelectedChannels}
                      />
                    );
                  })}
              </View>
            )}
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
    return;
  };

  const renderAddChannelForMobile = () => {
    // if ( !forward) {
    return (
      <FloatingAction
        color={floatingIcon ? '#4a4c58' : '#e85b49'}
        iconWidth={floatingIcon ? 22 : 20}
        overlayColor="rgba(37,38,48, 1)"
        onPressBackdrop={() => setFloatingIcon(false)}
        onPressMain={() => {
          setFloatingIcon(!floatingIcon);
        }}
        iconHeight={floatingIcon ? 22 : 20}
        actions={actions}
        position="right"
        onPressItem={(name) => {
          setFloatingIcon(!floatingIcon);

          if (name === 'chat') {
            // linkTo('/admin/newchat');
          } else {
            //@ts-ignore
            // data?.role === 'admin'
            if (true) {
              if (name === 'channel') {
                navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
                  screen: SELLER_NATIVE_APP_ROUTES.CREATE_CHANNEL_SCREEN,
                });
              }
            } else {
              // AlertMessage('Alert', 'Only admin can add new channel');
            }
          }
        }}
      />
    );
    // }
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
  const [routes] = React.useState([
    { key: 'first', title: 'My Channels' },
    { key: 'second', title: 'Principal Channels' },
    { key: 'third', title: 'Customer Channels' },
  ]);

  return (
    <>
      <View style={{ flex: 1 }}>
        <ChannelHeader user={workspaceData?.spaceName} />
        <TabView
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
        />
      </View>
      {renderAddChannelForMobile()}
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
    width: '100%',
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
    // position: 'absolute',
    alignContent: 'flex-end',
    top: 4,
    borderRadius: 71,
  },
});
