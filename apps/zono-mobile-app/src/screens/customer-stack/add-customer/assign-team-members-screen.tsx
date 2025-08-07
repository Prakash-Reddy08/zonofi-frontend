import { useEffect, useState } from 'react';
import { BackHandler, FlatList, View } from 'react-native';
import {
  CustomerStackNavProps,
  colors,
  globalStyles,
  useGetHeaderText,
  Text,
  EmptyStateView,
  SVGS,
  Strings,
  CfaItemView,
  MODAL_TYPES,
  GradientButton,
  getMetricValue,
  ZONOAPPROUTES,
  useAssignMember,
  CampaignCustomerLoader,
  SearchableHeader,
  ScreenWrapper,
  Divider,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';
import { isIos } from '@zonofi/common';

export const AssignTeamMemberScreen: React.FC<
  CustomerStackNavProps<'AssignTeamMemberScreen'>
> = ({ navigation, route }) => {
  const { inviteId } = route?.params ?? {};
  const { subHeaderText } = useGetHeaderText();
  const [showSearch, setShowSearch] = useState(false);

  const {
    teamMemberData,
    allSelectedItems,
    onItemPress,
    onAssignTeamMember,
    memberLoading,
    isLoading,
    onListEndReached,
    totalTeamMembers,
    resetPageNo,
  } = useAssignMember(inviteId);

  const onGoBack = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
      params: { refetch: true },
    });
    resetPageNo();
  };

  useEffect(() => {
    const backAction = () => {
      if (showSearch) {
        setShowSearch(false);
      } else {
        onGoBack();
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation, showSearch]);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <SearchableHeader
        headerText={Strings.ASSIGN_MEMBERS}
        onGoBack={onGoBack}
        subHeaderText={subHeaderText}
        onSearchClick={() => setShowSearch(!showSearch)}
        placeholder={Strings.SEARCH_TEAM_MEMEBRS}
        showSearch={showSearch}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={[globalStyles.flex1, globalStyles.pH16, globalStyles.pT16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB16,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {`${getMetricValue(totalTeamMembers)} ${upperCase(
            Strings.TEAM_MEMBERS
          )}`}
        </Text>
        {memberLoading ? (
          <CampaignCustomerLoader
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
          <FlatList
            data={teamMemberData}
            renderItem={({ item, index }) => (
              <CfaItemView
                item={item}
                index={index}
                isLast={index === teamMemberData?.length - 1}
                type={MODAL_TYPES.SELECT_MEMBER}
                onItemPress={onItemPress}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[globalStyles.pB100]}
            ListEmptyComponent={() => (
              <EmptyStateView
                headerText={Strings.NO_TEAM_MEMBER}
                icon={<SVGS.NoProduct />}
              />
            )}
            onEndReached={onListEndReached}
          />
        )}
      </View>
      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom20,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onAssignTeamMember}
          text={`${Strings.ASSIGN} ${getMetricValue(
            allSelectedItems?.length
          )} ${
            allSelectedItems?.length > 1 ? Strings.MEMBERS2 : Strings.MEMBER
          }`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={allSelectedItems?.length === 0}
          isLoading={isLoading}
        />
      </View>
    </ScreenWrapper>
  );
};
