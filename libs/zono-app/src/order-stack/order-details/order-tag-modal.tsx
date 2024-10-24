import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useApplyTagMutation,
  useCreateTagMutation,
  useGetLoggedInUserType,
  useLazyTagListQuery,
} from '@zonofi/seller-rtk-store';
import React, { Ref } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { SVGS } from '../../assets';
import { AnimatedSearchBar, BottomSheetModalWrapper, Text } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { Tags } from '../../types';

interface Props {
  tags?: { id: number; name: string }[];
  orderIds: number[];
  getOrder: () => void;
}

export const OrderTagModal = React.forwardRef(
  (props: Props, ref: Ref<BottomSheetModal>) => {
    const { tags: orderTags = [], orderIds, getOrder } = props;
    const snapPoints = React.useMemo(() => ['80%'], []);
    const onClose = () => {
      ref?.current?.close();
      getOrder();
    };

    //apis
    const [fetchTag, fetchTagRes] = useLazyTagListQuery();
    // update and new tag create
    const [createTag, createTagRes] = useCreateTagMutation();

    const [applyTag, applyTagRes] = useApplyTagMutation();

    const isTagLoading = React.useMemo(
      () =>
        fetchTagRes.isFetching ||
        fetchTagRes.isLoading ||
        createTagRes.isLoading ||
        applyTagRes.isLoading,
      [fetchTagRes, createTagRes, applyTagRes]
    );

    // state variables
    const searchKey = useAppSelector(getSearchKey) || '';
    const userData = useAppSelector(getUserData);
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const isDistributor = useGetLoggedInUserType() === 'distributor';
    const [tags, setTags] = React.useState<Tags[]>([]);
    const [unSelectedTags, setUnSelectedTags] = React.useState<Tags[]>([]);
    const [selectedTags, setSelectedTags] = React.useState<Tags[]>(orderTags);
    const [searchedSelectedTags, setSearchedSelectedTags] =
      React.useState<Tags[]>(selectedTags);
    const [searchedUnSelectedTags, setSearchedUnSelectedTags] =
      React.useState(unSelectedTags);
    const sellerWorkspaceId = isDistributor
      ? selectedPrincipal?.principalWorkspaceId
      : workspaceId;

    // permissions and conditions
    const canTagsApply = !isDistributor;
    const canTagsEdit = userData?.workspaceRoles?.includes(Strings.ADM);

    const isTagsEmpty = !tags.length;
    const isSearchNotFound =
      !searchedSelectedTags.length && !searchedUnSelectedTags.length;
    // methods
    const onClearSearch = () => {
      dispatch(updateSearchKey(''));
    };

    const onFetchTags = () => {
      fetchTag({
        workspaceId: sellerWorkspaceId,
        sellerWorkspaceId,
      });
    };

    const onCreateNewTag = (tagName: string) => {
      createTag({
        workspaceId: sellerWorkspaceId,
        sellerWorkspaceId: sellerWorkspaceId,
        name: tagName,
      });
    };

    const onDeleteTag = (tagId: number) => {
      createTag({
        workspaceId: sellerWorkspaceId,
        sellerWorkspaceId: sellerWorkspaceId,
        id: tagId,
        isArchived: true,
      });
    };

    const onUnSelectTag = (tag: Tags) => {
      applyTag({
        workspaceId: sellerWorkspaceId,
        body: {
          workspaceId: sellerWorkspaceId,
          orderIds,
          tagId: tag?.id,
          toBeRemoved: true,
        },
      });
    };

    const onSelectTag = (tag: Tags) => {
      applyTag({
        workspaceId: sellerWorkspaceId,
        body: {
          workspaceId: sellerWorkspaceId,
          orderIds,
          tagId: tag?.id,
        },
      });
    };

    // side effects
    React.useEffect(() => {
      if (orderTags?.length) {
        setSelectedTags(orderTags);
      }
    }, [orderTags]);
    React.useEffect(() => {
      onFetchTags();
    }, [createTagRes]);

    React.useEffect(() => {
      if (fetchTagRes.isSuccess) {
        setTags(
          fetchTagRes.data.map((tag) => ({
            id: tag.id,
            name: tag.name,
          }))
        );
      }
    }, [fetchTagRes]);

    React.useEffect(() => {
      const unSelectedTags = tags.filter((tag) => {
        if (selectedTags.find((sTag) => sTag.id === tag.id)) {
          return false;
        }
        return true;
      });
      setUnSelectedTags(unSelectedTags);
    }, [selectedTags, tags]);

    React.useEffect(() => {
      if (searchKey) {
        const searchedSTags = selectedTags.filter((sTag) =>
          sTag?.name
            ?.toLocaleLowerCase()
            ?.includes(searchKey?.toLocaleLowerCase())
        );

        const searchedUnTags = unSelectedTags.filter((sTag) =>
          sTag?.name
            ?.toLocaleLowerCase()
            ?.includes(searchKey?.toLocaleLowerCase())
        );

        setSearchedSelectedTags(searchedSTags);
        setSearchedUnSelectedTags(searchedUnTags);
      } else {
        setSearchedSelectedTags(selectedTags);
        setSearchedUnSelectedTags(unSelectedTags);
      }
    }, [searchKey, selectedTags, unSelectedTags]);

    React.useEffect(() => {
      if (applyTagRes.isSuccess && applyTagRes.originalArgs?.body?.tagId) {
        const curTagId = applyTagRes.originalArgs.body.tagId;
        const curTag = tags.find((tag) => tag.id === curTagId);
        if (applyTagRes.originalArgs?.body?.toBeRemoved) {
          const filterSTag = selectedTags.filter(
            (sTag) => sTag.id !== curTagId
          );
          setSelectedTags(filterSTag);
          if (curTag) setUnSelectedTags((prev) => [curTag, ...prev]);
        } else {
          const filterUnTag = unSelectedTags.filter(
            (sTag) => sTag.id !== curTagId
          );
          setUnSelectedTags(filterUnTag);
          if (curTag) setSelectedTags((prev) => [curTag, ...prev]);
        }
      }
    }, [applyTagRes]);

    const getTagItem = (
      tag: Tags,
      isSelected: boolean,
      onPress: (tag: Tags) => void
    ) => {
      return (
        <TouchableOpacity
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pV8,
            globalStyles.pR12,
            globalStyles.pL8,
            globalStyles.borderRd6,
            {
              backgroundColor: colors['lightTheme'].white,
            },
            isSelected && {
              borderWidth: 1,
              borderColor: colors['lightTheme'].limeGreen,
            },
          ]}
          disabled={!canTagsApply}
          onPress={() => onPress(tag)}
        >
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
            <SVGS.Tag />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {tag.name}
            </Text>
          </View>
          {isSelected && (
            <Icon
              type="antdesign"
              name="closecircle"
              color={colors['lightTheme'].textPrimaryGrey}
              size={14}
              //   style={[globalStyles.mL4, globalStyles.mR8]}
            />
          )}
        </TouchableOpacity>
      );
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onClose}
        enablePanDownToClose={false}
        activeOffsetY={[-300, 300]}
      >
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View
            style={[
              globalStyles.gap16,
              globalStyles.borderBWith1,
              {
                backgroundColor: colors['lightTheme'].white,
                borderBottomColor: colors['lightTheme'].grey25Opacity,
              },
            ]}
          >
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mH20,
              ]}
            >
              <TouchableOpacity onPress={onClose} disabled={isTagLoading}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    {
                      color: isTagLoading
                        ? colors['lightTheme'].grey
                        : colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {Strings.ADD_TAG}
              </Text>
              <TouchableOpacity onPress={onClose} disabled={isTagLoading}>
                {isTagLoading ? (
                  <ActivityIndicator
                    color={colors['lightTheme'].brandiesBlue}
                  />
                ) : (
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.DONE}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
            <AnimatedSearchBar
              placeholder={Strings.TAG_SEARCH}
              showSearchIcon={false}
              hideCancel={true}
              onCrossIconPress={onClearSearch}
              recentSearchType={RecentSearchTypes.TAGS}
            />
          </View>
          {isTagsEmpty ? (
            <EmptyTagView canTagsEdit={false} />
          ) : isSearchNotFound ? (
            <EmptyTagView
              canTagsEdit={canTagsEdit}
              onPress={() => onCreateNewTag(searchKey)}
              value={searchKey}
            />
          ) : (
            <ScrollView
              keyboardShouldPersistTaps={'handled'}
              contentContainerStyle={[
                globalStyles.gap8,
                globalStyles.pH20,
                globalStyles.pT12,
              ]}
            >
              {searchedSelectedTags.map((tag) => {
                return getTagItem(tag, true, onUnSelectTag);
              })}
              {!!searchedSelectedTags.length &&
                !!searchedUnSelectedTags.length && (
                  <Divider style={[globalStyles.divider, globalStyles.mV16]} />
                )}
              {searchedUnSelectedTags.map((tag) => {
                return getTagItem(tag, false, onSelectTag);
              })}
            </ScrollView>
          )}
        </View>
      </BottomSheetModalWrapper>
    );
  }
);

interface EmptyTagViewProps {
  canTagsEdit?: boolean;
  onPress?: () => void;
  value?: string;
}

const EmptyTagView: React.FC<EmptyTagViewProps> = ({
  canTagsEdit,
  value,
  onPress,
}) => {
  return (
    <View
      style={[
        globalStyles.m16,
        globalStyles.alCentJcCenter,
        globalStyles.borderRd12,
        globalStyles.gap8,
        globalStyles.pV30,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <SVGS.TagLarge />
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {Strings.NO_TAG_FOUND}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {Strings.No_TAG_RESULT_MATCH}
      </Text>
      {canTagsEdit && (
        <TouchableOpacity
          onPress={onPress}
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.pH18,
            globalStyles.pV12,
            globalStyles.borderWidth1,
            {
              borderColor: colors['lightTheme'].black,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >{`Create "${value}"`}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
