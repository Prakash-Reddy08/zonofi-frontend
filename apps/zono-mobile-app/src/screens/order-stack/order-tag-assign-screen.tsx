import {
  DateRange,
  GradientButton,
  NavigationService,
  OrderAssignTagModal,
  OrderTagChip,
  OrdersView,
  SVGS,
  Strings,
  Text,
  colors,
  globalStyles,
  useOrderTag,
} from '@zonofi/zono-app';
import React from 'react';
import { OrderStackNavProps } from '../../navigation';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ErrorVariants,
  dispatch,
  showToast,
  updateIsAssignTags,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';

interface Props {
  dataRange: DateRange;
}

export const OrderTagAssignScreen: React.FC<
  OrderStackNavProps<'OrderTagAssignScreen'>
> = ({ navigation, route }) => {
  const topInsets = useSafeAreaInsets().top;
  const [selectedOrderIds, setOrderSelectedIds] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const tagAssignModalRef = React.useRef<BottomSheetModal>();
  const onSelectOrder = React.useCallback(
    (id: string) => {
      const foundId = selectedOrderIds.find((orderId) => orderId === id);
      if (foundId) {
        const filteredIds = selectedOrderIds.filter(
          (orderId) => orderId !== id
        );
        setOrderSelectedIds(filteredIds);
      } else {
        setOrderSelectedIds((prev) => [...prev, id]);
      }
    },
    [selectedOrderIds]
  );
  const [isTagsFooterFullView, setIsTagsFooterFullView] = React.useState(false);
  const {
    allTags,
    onCreateNewTag,
    onDeleteTag,
    onLocalSelectTag: onSelectTag,
    onLocalUnSelectTag: onUnSelectTag,
    onSelectTag: onSelectTagWithApi,
    onUnSelectAllTags,
    selectedTags,
    unSelectedTags,
    canTagsEdit,
  } = useOrderTag({
    orderTags: [],
    orderIds: selectedOrderIds.map(Number),
  });

  const onToggleTagsFooterFullView = () => {
    if (!isTagsFooterFullView) {
      tagAssignModalRef.current?.present();
    } else {
      tagAssignModalRef.current?.close();
    }
    setIsTagsFooterFullView((prev) => !prev);
  };

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        dispatch(updateIsAssignTags(false));
      };
    }, [])
  );

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          marginTop: topInsets,
          paddingBottom: 16,
        },
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View style={[globalStyles.mL16, globalStyles.mT24]}>
        <View style={[globalStyles.gap36, globalStyles.mB16]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
            <TouchableOpacity onPress={() => navigation?.goBack()}>
              <SVGS.CrossBlack color={colors['lightTheme'].black} />
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.ASSIGN_TAGS}
            </Text>
          </View>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {`${selectedOrderIds.length.toString().padStart(2, '0')} Selected`}
          </Text>
        </View>
      </View>
      <OrdersView
        dateRange={route.params.dateRange}
        navigate={onSelectOrder}
        isEdit
        selectedIds={selectedOrderIds}
      />
      {!!selectedOrderIds.length && (
        <View
          style={[
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <View
            style={[
              globalStyles.borderRdTop16,
              {
                borderTopColor: colors['lightTheme'].white,
              },
              globalStyles.pH16,
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold10,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.SELECT_TO_ASSIGN_TAGS}
              </Text>
              <TouchableOpacity onPress={onToggleTagsFooterFullView}>
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium10,
                      {
                        color: colors['lightTheme'].brandiesBlue,
                      },
                    ]}
                  >
                    {isTagsFooterFullView
                      ? Strings.VIEW_LESS
                      : Strings.VIEW_ALL}
                  </Text>
                  <Icon
                    type="entypo"
                    name={`chevron-${isTagsFooterFullView ? 'down' : 'up'}`}
                    size={18}
                    color={colors['lightTheme'].brandiesBlue}
                    style={[isTagsFooterFullView && globalStyles.mT4]}
                  />
                </View>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              contentContainerStyle={[globalStyles.pV8, globalStyles.gap4]}
            >
              {selectedTags.map((tag) => (
                <TouchableOpacity
                  key={tag.id}
                  style={[
                    globalStyles.flexRowAlCenter,
                    globalStyles.borderWidth1,
                    globalStyles.borderRd6,
                    globalStyles.pH12,
                    globalStyles.gap4,
                    { borderColor: colors['lightTheme'].limeGreen },
                  ]}
                  onPress={() => onUnSelectTag(tag)}
                >
                  <SVGS.TagBlackSmall />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium10,
                      {
                        color: colors['lightTheme'].primaryTextBlack,
                      },
                    ]}
                  >
                    {tag.name}
                  </Text>
                  {!!canTagsEdit && (
                    <TouchableOpacity onPress={() => onDeleteTag(tag.id)}>
                      <Icon
                        type="antdesign"
                        name="closecircle"
                        color={colors['lightTheme'].textPrimaryGrey}
                        size={14}
                      />
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>
              ))}
              {unSelectedTags.map((tag) => (
                <TouchableOpacity
                  key={tag.id}
                  style={[
                    globalStyles.flexRowAlCenter,
                    globalStyles.borderWidth1,
                    globalStyles.borderRd6,
                    globalStyles.pH12,
                    globalStyles.gap4,
                    { borderColor: colors['lightTheme'].pineGreen },
                  ]}
                  onPress={() => {
                    onSelectTag(tag);
                  }}
                >
                  <SVGS.Tag />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium10,

                      {
                        color: colors['lightTheme'].disabledGrey,
                      },
                    ]}
                  >
                    {tag.name}
                  </Text>
                  {!!canTagsEdit && (
                    <TouchableOpacity onPress={() => onDeleteTag(tag.id)}>
                      <Icon
                        type="antdesign"
                        name="closecircle"
                        color={colors['lightTheme'].textPrimaryGrey}
                        size={14}
                      />
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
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
                      .then((res) => {
                        setIsLoading(false);
                        navigation.goBack();
                      })
                      .catch(() => {
                        dispatch(
                          showToast({
                            canDisplay: true,
                            message: 'Failed to assign tags',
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
                        message: 'Failed to assign tags',
                        responseStatus: '',
                        type: ErrorVariants.DANGER,
                      })
                    );
                  })
                  .finally(() => {
                    setIsLoading(false);
                  });
              }}
              text={'Assign Tags'}
              gradientColor={Object.values(
                colors['lightTheme'].secondaryGradient
              )}
              disabled={!selectedTags.length || isLoading}
              isLoading={isLoading}
            />
          </View>

          <OrderAssignTagModal
            ref={tagAssignModalRef}
            selectedTags={selectedTags}
            unSelectedTags={unSelectedTags}
            onSelectTag={onSelectTag}
            onSelectTagWithApi={onSelectTagWithApi}
            onUnSelectTag={onUnSelectTag}
            onDeleteTag={onDeleteTag}
            onCreateNewTag={onCreateNewTag}
            isFullView={isTagsFooterFullView}
            onToggleFullView={onToggleTagsFooterFullView}
            onUnSelectAllTags={onUnSelectAllTags}
            onAssignSuccess={() => navigation.goBack()}
            allTags={allTags}
          />
        </View>
      )}
    </SafeAreaView>
  );
};
