import React, { Ref } from 'react';
import { AnimatedSearchBar, BottomSheetModalWrapper, Text } from '../../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { View } from 'react-native';
import { Strings } from '../../constants';
import {
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useApplyTagMutation,
  useCreateTagMutation,
  useGetLoggedInUserType,
  useLazyTagListQuery,
  useListOrdersMutation,
  workspaceApi,
} from '@zonofi/seller-rtk-store';
import { ScrollView } from 'react-native';
import { Divider } from 'react-native-paper';
import { TouchableOpacity } from 'react-native';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';

interface Props {
  tags?: { id: number; name: string }[];
  orderIds: number[];
  getOrder: () => void;
}

interface Tags {
  id: number;
  name: string;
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

    // state variables
    const searchKey = useAppSelector(getSearchKey);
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
      ? selectedPrincipal.workspaceId
      : workspaceId;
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

    // side effects
    React.useEffect(() => {
      console.log('orderTags => ', orderTags);
      if (orderTags.length) {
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
          setUnSelectedTags((prev) => [curTag, ...prev]);
        } else {
          const filterUnTag = unSelectedTags.filter(
            (sTag) => sTag.id !== curTagId
          );
          setUnSelectedTags(filterUnTag);
          setSelectedTags((prev) => [curTag, ...prev]);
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
            <TouchableOpacity onPress={() => onDeleteTag(tag.id)}>
              <Icon
                type="antdesign"
                name="closecircle"
                color={colors['lightTheme'].textPrimaryGrey}
                size={14}
                //   style={[globalStyles.mL4, globalStyles.mR8]}
              />
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      );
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

    const isTagsEmpty = !tags.length;
    const isSearchNotFound =
      !searchedSelectedTags.length && !searchedUnSelectedTags.length;

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onClose}
        enablePanDownToClose={false}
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
              <TouchableOpacity onPress={onClose}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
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
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.DONE}
              </Text>
            </View>
            <AnimatedSearchBar
              placeholder={Strings.SEARCH}
              showSearchIcon={false}
              hideCancel={true}
              onCrossIconPress={onClearSearch}
              recentSearchType={RecentSearchTypes.TAGS}
            />
          </View>
          {isTagsEmpty ? (
            <EmptyTagView isSearched={false} />
          ) : isSearchNotFound ? (
            <EmptyTagView
              isSearched={true}
              onPress={() => onCreateNewTag(searchKey)}
              value={searchKey}
            />
          ) : (
            <ScrollView
              contentContainerStyle={[
                globalStyles.gap8,
                globalStyles.pH20,
                globalStyles.pT12,
              ]}
            >
              {searchedSelectedTags.map((tag) => {
                return getTagItem(tag, true, onUnSelectTag);
              })}
              <Divider />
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
  isSearched?: boolean;
  onPress?: () => void;
  value?: string;
}

const EmptyTagView: React.FC<EmptyTagViewProps> = ({
  isSearched,
  value,
  onPress,
}) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.alCentJcCenter,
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
      {isSearched && (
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
