import { NavigationProp, RouteProp } from '@react-navigation/native';
import { useGetChannelDetails } from '@zonofi/chats-common';
import {
  getCommonThreads,
  useAppSelector,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import {
  AdminType,
  Avatar,
  ChannelMmeberInfo,
  RouteDataType,
  SVGS,
  Strings,
  ThreadDetailSection,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  hasValue,
  Text,
} from '@zonofi/zono-app';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  Linking,
  ActivityIndicator,
} from 'react-native';

interface MmemberViewInfoScreenProps {
  navigation: NavigationProp<any>;
  route: RouteProp<{ data: RouteDataType }, 'data'>;
}

export const MmemberViewInfoScreen: React.FC<MmemberViewInfoScreenProps> = ({
  navigation,
  route,
}) => {
  const {
    channelId,
    sellerWorkspaceId,
    userId,
    workSpaceId,
    customerSelected,
    memberSelected,
    channelRole,
  } =
    //@ts-ignore
    route.params?.data;

  const [showAll, setShowAll] = useState(false);
  const [loadingUserId, setLoadingUserId] = useState<string | null>(null);
  const [loader, setLoader] = useState(false);
  const [removeChannelMember, removeChannelMemberResponse] =
    useRemoveChannelMemberMutation();
  const commonThreads = useAppSelector(getCommonThreads);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: () => {
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
      setLoadingUserId('');
      setLoader(false);
    },
    onError: () => {
      setLoadingUserId('');
      setLoader(false);
    },
  });

  const channelName =
    memberSelected?.employeeName ??
    customerSelected?.name ??
    customerSelected?.employeeName ??
    'NA';
  const profilePic = memberSelected?.profilePic ?? customerSelected?.profilePic;
  const role =
    memberSelected?.role ?? (customerSelected?.userType || channelRole);
  const inviteId = memberSelected?.inviteId ?? customerSelected?.inviteId;
  const phone = memberSelected?.phone ?? customerSelected?.phone;

  const myComonThreads = commonThreads?.map((channel) => ({
    leftIcon: (
      <Avatar
        size={42}
        title={channel?.name}
        styles={{ marginHorizontal: 0 }}
      />
    ),
    descText: channel?.name || 'NA',
    subDescText: '',
    onPress: () => {
      onThreadPress(channel.id);
    },
    showRightIcon: true,
    isloading: loader && loadingUserId === channel.id,
  }));

  const onThreadPress = (id: string) => {
    setLoadingUserId(id);
    setLoader(true);
    getChannelDetails(id);
  };

  const MediaDetailObj = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.MEDIA_SCREEN);
      },
    },
  ];

  const openDailPaid = () => {
    Linking.openURL(`tel:${phone?.slice(3) || ''}`);
  };

  const onMessagePress = () => {};

  const onRemoveFromThread = () => {
    const payload = {
      channelId: channelId,
      workspaceId: workSpaceId,
      userId: userId,
      memberIds: hasValue(memberSelected) ? [memberSelected?.inviteId] : [],
      customerIds: hasValue(customerSelected)
        ? [customerSelected?.inviteId]
        : [],
      inviteId: inviteId,
      employeeName: hasValue(customerSelected)
        ? customerSelected?.companyName
        : memberSelected?.employeeName,
      sellerWorkspaceId: sellerWorkspaceId || workSpaceId,
    };
    removeChannelMember(payload);
  };

  useEffect(() => {
    if (removeChannelMemberResponse.isSuccess) {
      onGoBack();
    }
  }, [removeChannelMemberResponse.isSuccess]);

  // const shouldShowRemoveButton =
  //   !hasValue(customerSelected) &&
  //   (!hasValue(memberSelected) ||
  //     (hasValue(memberSelected) &&
  //       'role' in memberSelected &&
  //       ![AdminType.ADMIN, AdminType.CUSTOMERADMIN].includes(role)));

  const shouldShowRemoveButton = false;
  
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.MEMBER_INFO}
        onGoBack={onGoBack}
        headerTextStyle={[globalStyles.centerHeaderText]}
      />
      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
      >
        <ChannelMmeberInfo
          channelName={channelName}
          profilePic={profilePic}
          teamMember={!!role}
          role={role}
        />
        <View
          style={[
            !!phone
              ? globalStyles.flexRowAlCenterJcSpaceBetn
              : globalStyles.flexRowAlCenterJcCenter,
          ]}
        >
          {!!phone && (
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.width49,
                globalStyles.pV16,
                globalStyles.borderRd16,
                globalStyles.alignItemsCenter,
                {
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
              onPress={openDailPaid}
            >
              <SVGS.PhoneBlue />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.CALL}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              !!phone ? globalStyles.width49 : globalStyles.width100,
              globalStyles.pV16,
              globalStyles.borderRd16,
              globalStyles.alignItemsCenter,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
            onPress={onMessagePress}
          >
            <SVGS.ThreadBlue />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.MESSAGE}
            </Text>
          </TouchableOpacity>
        </View>

        <ThreadDetailSection items={MediaDetailObj} />
        {myComonThreads?.length > 0 && (
          <>
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.mT22,
                globalStyles.letterSpaceOneAndtwoTenth,
                {
                  color: colors['lightTheme'].secondaryBlack,
                },
              ]}
            >{`${myComonThreads?.length} ${Strings.COMMON_THREAD}`}</Text>
            <ThreadDetailSection
              items={myComonThreads}
              showAll={showAll}
              onShowAllToggle={() => setShowAll((prevShowAll) => !prevShowAll)}
              showRemainingText={Strings.THREADS}
            />
          </>
        )}

        {shouldShowRemoveButton && (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.width100,
              globalStyles.pV18,
              globalStyles.mT14,
              globalStyles.borderRd16,
              globalStyles.pL12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
            onPress={onRemoveFromThread}
          >
            {removeChannelMemberResponse.isLoading ? (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].red70Opacity}
              />
            ) : (
              <>
                <SVGS.RemoveThread />
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mL8,
                    {
                      color: colors['lightTheme'].red70Opacity,
                    },
                  ]}
                >
                  {Strings.LEAVE_THREAD}
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};
