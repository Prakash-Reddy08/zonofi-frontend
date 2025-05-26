import React, { Ref } from 'react';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  GradientButton,
  Text,
  Toast,
} from '../../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { View } from 'react-native';
import { Strings } from '../../constants';
import {
  ErrorVariants,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  updateSearchKey,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ScrollView } from 'react-native';
import { Divider } from 'react-native-paper';
import { TouchableOpacity } from 'react-native';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';
import { Tags } from '../../types';

interface Props {
  selectedTags: Tags[];
  unSelectedTags: Tags[];
  onSelectTag: (tag: Tags) => void;
  onSelectTagWithApi: (tag: Tags) => void;
  onUnSelectTag: (tag: Tags) => void;
  onDeleteTag: (tagId: number) => void;
  onCreateNewTag: (tagName) => void;
  isFullView: boolean;
  onToggleFullView: () => void;
  onUnSelectAllTags: () => Promise<void[]>;
  onAssignSuccess: () => void;
  allTags: Tags[];
}

export const OrderAssignTagModal = React.forwardRef(
  (props: Props, ref: Ref<BottomSheetModal>) => {
    const {
      allTags,
      selectedTags,
      unSelectedTags,
      onSelectTag,
      onSelectTagWithApi,
      onUnSelectTag,
      onDeleteTag,
      onCreateNewTag,
      onUnSelectAllTags,
      onAssignSuccess,
      isFullView,
      onToggleFullView,
    } = props;
    const snapPoints = React.useMemo(() => ['60%'], []);
    const onClose = () => {
      onToggleFullView();
      ref?.current?.close();
    };

    // state variables
    const searchKey = useAppSelector(getSearchKey);
    const userData = useAppSelector(getUserData);
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const isDistributor = useGetLoggedInUserType() === 'distributor';
    const [searchedSelectedTags, setSearchedSelectedTags] =
      React.useState<Tags[]>(selectedTags);
    const [searchedUnSelectedTags, setSearchedUnSelectedTags] =
      React.useState(unSelectedTags);
    const [searchedAllTags, setSearchedAllTags] =
      React.useState<Tags[]>(allTags);
    const sellerWorkspaceId = isDistributor
      ? selectedPrincipal.principalWorkspaceId
      : workspaceId;

    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    // for permforming operations like delete tag
    const [isManageOptions, setIsManageOptions] =
      React.useState<boolean>(false);
    // permissions and conditions
    const canTagsApply = !isDistributor;
    const canTagsEdit = userData?.workspaceRoles?.includes(Strings.ADM);

    const isTagsEmpty = !allTags.length;
    const isSearchNotFound =
      !searchedSelectedTags.length && !searchedUnSelectedTags.length;
    // methods
    const onClearSearch = () => {
      dispatch(updateSearchKey(''));
    };

    const onManageOption = () => {
      setIsManageOptions((prev) => !prev);
    };

    React.useEffect(() => {
      if (searchKey) {
        const searchedSTags = selectedTags.filter((sTag) =>
          sTag?.name?.toLowerCase()?.includes(searchKey?.toLowerCase())
        );

        const searchedUnTags = unSelectedTags.filter((sTag) =>
          sTag?.name?.toLowerCase()?.includes(searchKey?.toLowerCase())
        );

        const searchedAllTags = allTags.filter((tag) =>
          tag?.name?.toLowerCase()?.includes(searchKey?.toLowerCase())
        );
        setSearchedSelectedTags(searchedSTags);
        setSearchedUnSelectedTags(searchedUnTags);
        setSearchedAllTags(searchedAllTags);
      } else {
        setSearchedSelectedTags(selectedTags);
        setSearchedUnSelectedTags(unSelectedTags);
        setSearchedAllTags(allTags);
      }
    }, [searchKey, selectedTags, unSelectedTags]);

    const getTagItem = (
      tag: Tags,
      isSelected: boolean,
      onPress: (tag: Tags) => void,
      isDelete = false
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
          onPress={() => (isDelete ? onDeleteTag(tag.id) : onPress(tag))}
          key={tag.id}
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
          {(isSelected || isDelete) && (
            <Icon
              type="antdesign"
              name="closecircle"
              color={colors['lightTheme'].textPrimaryGrey}
              size={14}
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
              <Text
                style={[
                  globalStyles.ttHovesDemiBold10,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.SELECT_TO_ASSIGN_TAGS}
              </Text>
              <TouchableOpacity onPress={onToggleFullView}>
                <View style={[globalStyles.gap4]}>
                  <View style={[globalStyles.flexRowAlCenter]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium10,
                        {
                          color: colors['lightTheme'].brandiesBlue,
                        },
                      ]}
                    >
                      {isFullView ? Strings.VIEW_LESS : Strings.VIEW_ALL}
                    </Text>
                    <Icon
                      type="entypo"
                      name={`chevron-${isFullView ? 'up' : 'down'}`}
                      size={18}
                      color={colors['lightTheme'].brandiesBlue}
                      style={[isFullView && globalStyles.mT4]}
                    />
                  </View>

                  {canTagsEdit && (
                    <TouchableOpacity
                      style={[globalStyles.flexRowAlCenter]}
                      onPress={onManageOption}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium14,
                          {
                            color: colors['lightTheme'].brandiesBlue,
                          },
                        ]}
                      >
                        {isManageOptions ? Strings.DONE : Strings.MANAGE}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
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
              canTagsEdit={canTagsEdit && !isManageOptions}
              onPress={() => onCreateNewTag(searchKey)}
              value={searchKey}
            />
          ) : (
            <ScrollView
              keyboardShouldPersistTaps={'handled'}
              scrollEnabled={true}
              contentContainerStyle={[
                globalStyles.gap8,
                globalStyles.pH20,
                globalStyles.pT12,
                globalStyles.pB12,
              ]}
            >
              {isManageOptions ? (
                <>
                  {searchedAllTags.map((tag) => {
                    return getTagItem(tag, false, (tags) => {}, true);
                  })}
                </>
              ) : (
                <>
                  {searchedSelectedTags.map((tag) => {
                    return getTagItem(tag, true, onUnSelectTag);
                  })}
                  {!!searchedSelectedTags.length &&
                    !!searchedUnSelectedTags.length && (
                      <Divider
                        style={[globalStyles.divider, globalStyles.mV16]}
                      />
                    )}
                  {searchedUnSelectedTags.map((tag) => {
                    return getTagItem(tag, false, onSelectTag);
                  })}
                </>
              )}
            </ScrollView>
          )}
          {!isTagsEmpty && !isSearchNotFound && !isManageOptions && (
            <View style={[globalStyles.mH20, globalStyles.pB12]}>
              <GradientButton
                onPress={() => {
                  setIsLoading(true);
                  onUnSelectAllTags()
                    .then(() => {
                      Promise.all(
                        selectedTags.map((tag) => {
                          onSelectTagWithApi(tag);
                        })
                      )
                        .then(() => {
                          setIsLoading(false);
                          onAssignSuccess();
                        })
                        .catch(() => {
                          dispatch(
                            showToast({
                              canDisplay: true,
                              message: Strings.FAILED_TO_ASSIGN_TAGS,
                              responseStatus: '',
                              type: ErrorVariants.DANGER,
                            })
                          );
                        });
                    })
                    .catch(() => {
                      dispatch(
                        showToast({
                          canDisplay: true,
                          message: Strings.FAILED_TO_ASSIGN_TAGS,
                          responseStatus: '',
                          type: ErrorVariants.DANGER,
                        })
                      );
                    })
                    .finally(() => {
                      setIsLoading(false);
                    });
                }}
                text={Strings.ASSIGN_TAGS}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                disabled={!selectedTags.length || isLoading}
                isLoading={isLoading}
              />
            </View>
          )}
        </View>
        <Toast />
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
  value = '',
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
          >
            {Strings.CREATE_X.replace('X', value)}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
