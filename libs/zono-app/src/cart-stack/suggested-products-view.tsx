import React, { useCallback } from 'react';
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, Strings, ZONOAPPROUTES } from '../constants';
import Animated, {
  Easing,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import { mix } from '@shopify/react-native-skia';
import { AccordionT, AccordionTouchable, BlurBackground } from '../common';
import _ from 'lodash';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { Picker } from '@react-native-picker/picker';
import {
  RecommendedProducts,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  useAppSelector,
  useLazyGetUserQuery,
  useRecommendedProductsMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { SuggestedProductsItem } from './suggested-product-item';
import { ActivityIndicator, Divider } from 'react-native-paper';
import { CongratulationsCartModal } from './congratulations-modal';
import { useFocusEffect } from '@react-navigation/native';

enum ActiveInput {
  DAY = 'day',
  CFA = 'cfa',
  DIV = 'div',
}
interface SuggestedProductsViewProps {
  navigateToOrder: () => void;
}

export const SuggestedProductsView: React.FC<SuggestedProductsViewProps> = ({
  navigateToOrder,
}) => {
  const days = _.range(5, 150, 5);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);

  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];

  //Api Calls
  const [fetchUser, userData] = useLazyGetUserQuery();

  const [fetchProducts, productsResponse] = useRecommendedProductsMutation();
  const [addToCart, addToCartResponse] = useUpdateActiveOrderItemMutation();

  //setStates
  const [recommendedProducts, setRecommendedProducts] = React.useState({
    fulFillmentLocationId: '',
    inventoryDays: 5,
    multiplier: '',
    customerId: selectedPrincipal.inviteId,
    divisionIds: [],
  });

  const [activeInput, setActiveInput] = React.useState(ActiveInput.DAY);

  const [listInput, setListInput] = React.useState<{
    cfaList: { id: string; value: string }[];
    divisionList: { id: string; value: string }[];
  }>({
    cfaList: [{ id: '', value: 'none' }],
    divisionList: [{ id: '', value: 'none' }],
  });

  const [productsList, setProductsList] = React.useState<RecommendedProducts[]>(
    []
  );

  const [isBlur, setIsBlur] = React.useState(true);

  //useEffects
  useFocusEffect(
    useCallback(() => {
      if (currentTabIndex === 2) {
        fetchUser({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          includeCFA: true,
        });
      }
    }, [currentTabIndex])
  );

  React.useEffect(() => {
    if (userData.isSuccess && !_.isNil(userData.data)) {
      if (!_.isEmpty(userData.data?.customerCFADivisions)) {
        const cfas = getCfaList();
        const divisions = getDivisionsList();
        setListInput({
          ...{
            ...listInput,
            cfaList: [...listInput.cfaList, ...cfas],
            divisionList: [...listInput.divisionList, ...divisions],
          },
        });
      }
    }
  }, [userData]);

  React.useEffect(() => {
    if (productsResponse?.isSuccess && productsResponse?.data) {
      setProductsList(productsResponse?.data?.recommendedProducts);
    }
  }, [productsResponse]);

  React.useEffect(() => {
    const onSuccessAddToCart = async () => {
      if (addToCartResponse?.isSuccess && addToCartResponse?.data) {
        await setIsBlur(false);
        showCongratulationsCartModal();
      }
    };

    onSuccessAddToCart();
  }, [addToCartResponse]);

  //refs
  const animatedRef = useAnimatedRef<View>();
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);

  //Animation Logic
  const open = useSharedValue(false);
  const progress = useDerivedValue(() =>
    open.value
      ? withSpring(1)
      : withTiming(0, { duration: 400, easing: Easing.linear })
  );
  const height = useSharedValue(0);
  const animatedStyle = {
    //@ts-ignore
    icon: useAnimatedStyle(() => {
      return {
        transform: [{ rotateZ: `${mix(progress.value, 0, Math.PI)}rad` }],
      };
    }),
  };

  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const activeOffsetX = [-999, 999];
  const activeOffsetY = [-20, 20];
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  const showCongratulationsCartModal = () => {
    congratulationsCartModalRef?.current?.present();
  };
  const hideCongratulationsCartModal = () => {
    congratulationsCartModalRef?.current?.dismiss();
  };

  const Backdrop = React.useCallback(
    () => isBlur && <BlurBackground />,
    [isBlur]
  );

  const handleChangeText = (text) => {
    // Regular expression to match integers and decimal numbers
    const numberPattern = /^-?\d+(\.\d*)?$/;
    if (numberPattern.test(text) || text === '') {
      setRecommendedProducts({
        ...recommendedProducts,
        multiplier: text,
      });
    }
  };

  const updateItemQuantity = (id: number, qty: string) => {
    setProductsList((prevList) =>
      prevList.map((product) =>
        product.productVariantId === id
          ? { ...product, recommendedQty: Number(qty) }
          : product
      )
    );
  };

  const checkMultiplierIsEmpty = recommendedProducts.multiplier === '';

  const getCfaList = () => {
    return userData.data?.customerCFADivisions.map((val) => {
      return {
        id: val.id,
        value: val.name,
      };
    });
  };

  const getDivisionsList = () => {
    return userData.data?.customerCFADivisions
      .flatMap((cfa) => cfa.divisions)
      .map((div) => {
        return {
          id: div.id,
          value: div.name,
        };
      });
  };

  const getListComponent = React.useMemo(() => {
    switch (activeInput) {
      case ActiveInput.CFA:
        return listInput?.cfaList?.map((val) => (
          <Picker.Item key={val.id} label={val.value} value={val.id} />
        ));
      case ActiveInput.DIV:
        return listInput?.divisionList?.map((val) => (
          <Picker.Item key={val.id} label={val.value} value={val.id} />
        ));

      case ActiveInput.DAY:
        return days.map((val) => (
          <Picker.Item label={`${val} days`} value={val} />
        ));
      default:
        return days.map((val) => (
          <Picker.Item label={`${val} days`} value={val} />
        ));
    }
  }, [activeInput, listInput.cfaList, listInput.divisionList, days]);

  const updateOnPickerValueChange = React.useCallback(
    (itemValue: any) => {
      switch (activeInput) {
        case ActiveInput.CFA:
          setRecommendedProducts({
            ...recommendedProducts,
            fulFillmentLocationId: itemValue,
          });
          break;
        case ActiveInput.DIV:
          setRecommendedProducts({
            ...recommendedProducts,
            divisionIds: [itemValue],
          });
          break;
        case ActiveInput.DAY:
          setRecommendedProducts({
            ...recommendedProducts,
            inventoryDays: itemValue,
          });
          break;
        default:
          setRecommendedProducts({
            ...recommendedProducts,
            inventoryDays: itemValue,
          });
          break;
      }
    },
    [activeInput, recommendedProducts]
  );

  const getSelectedPickerValue = React.useCallback(() => {
    switch (activeInput) {
      case ActiveInput.CFA:
        return recommendedProducts.fulFillmentLocationId;
      case ActiveInput.DIV:
        return recommendedProducts.divisionIds[0];
      case ActiveInput.DAY:
        return recommendedProducts.inventoryDays;
      default:
        return recommendedProducts.inventoryDays;
    }
  }, [activeInput, recommendedProducts]);

  const styles = {
    pickerText: [
      globalStyles.poppinSemiBold14,
      { color: colors['lightTheme'].textPrimary },
    ],
  };

  const createOrder = () => {
    addToCart({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      body: {
        customerId: selectedPrincipal?.inviteId,
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        lines: productsList.map((product) => ({
          productVariantId: product.productVariantId,
          quantity: product.recommendedQty,
        })),
      },
    });
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <View style={[globalStyles.flexColJcSpaceBetn]}>
        <View style={{ height: ACTUAL_HEIGHT * 0.69 }}>
          <View
            style={[
              globalStyles.p16,
              globalStyles.mH12,
              globalStyles.mT10,
              globalStyles.borderRd8,
              { backgroundColor: colors['lightTheme'].secondary },
            ]}
          >
            <React.Fragment>
              <View style={[globalStyles.flexColumn]}>
                <View
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.mB16,
                  ]}
                >
                  <Text style={styles.pickerText}>
                    {Strings.GET_REC_PRODUCTS}
                  </Text>
                  <AccordionTouchable
                    animatedRef={animatedRef}
                    height={height}
                    open={open}
                    touchableStyle={[globalStyles.flexRowAlCenter]}
                    sideEffects={() => {}}
                  >
                    <Animated.View style={[animatedStyle.icon]}>
                      <Icon
                        name="down"
                        type="antdesign"
                        color={colors['lightTheme'].crayolaBlue}
                        size={12}
                      />
                    </Animated.View>
                  </AccordionTouchable>
                </View>
                <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                  <TouchableOpacity
                    onPress={handlePresentModalPress}
                    style={[globalStyles.flexRowAlCenter]}
                  >
                    <Icon
                      name="calendar-outline"
                      type="ionicon"
                      size={20}
                      color={colors['lightTheme'].grey}
                    />
                    <Text style={[...styles.pickerText, globalStyles.mL12]}>
                      {`${recommendedProducts.inventoryDays} days`}
                    </Text>
                  </TouchableOpacity>
                  <View style={[globalStyles.flexRowAlCenter]}>
                    <Icon
                      name="x-square"
                      type="feather"
                      size={20}
                      color={colors['lightTheme'].grey}
                      style={[globalStyles.mR12]}
                    />
                    <TextInput
                      keyboardType="numeric"
                      onChangeText={handleChangeText}
                      value={recommendedProducts.multiplier}
                      style={[globalStyles.poppinMedium14]}
                      placeholder="Qty Multiplier"
                      placeholderTextColor={colors['lightTheme'].grey50Opacity}
                    />
                    {recommendedProducts.multiplier !== '' && (
                      <Text
                        style={[
                          globalStyles.poppinMedium14,
                          { color: colors['lightTheme'].grey50Opacity },
                        ]}
                      >
                        {Strings.X_MULT}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
              <AccordionT animatedRef={animatedRef} height={height} open={open}>
                <View
                  style={[
                    globalStyles.flexColumnAlFlexStart,
                    globalStyles.mT30,
                  ]}
                >
                  <TouchableOpacity
                    onPress={() => {
                      setActiveInput(ActiveInput.CFA);
                      handlePresentModalPress();
                    }}
                    style={[globalStyles.flexRowAlCenter]}
                  >
                    <Icon
                      name="user"
                      type="antdesign"
                      size={20}
                      color={colors['lightTheme'].grey}
                      style={[globalStyles.mR12]}
                    />
                    <Text style={[...styles.pickerText]}>
                      {recommendedProducts.fulFillmentLocationId === ''
                        ? Strings.SEL_CFA
                        : listInput.cfaList.find(
                            (val) =>
                              val.id ===
                              recommendedProducts.fulFillmentLocationId
                          ).value}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setActiveInput(ActiveInput.DIV);
                      handlePresentModalPress();
                    }}
                    style={[globalStyles.flexRowAlCenter, globalStyles.mT30]}
                  >
                    <Icon
                      name="shapes"
                      type="font-awesome5"
                      size={20}
                      color={colors['lightTheme'].grey}
                      style={[globalStyles.mR12]}
                    />
                    <Text style={[...styles.pickerText]}>
                      {_.isEmpty(recommendedProducts.divisionIds) ||
                      recommendedProducts.divisionIds[0] === ''
                        ? Strings.SEL_DIV
                        : listInput.divisionList.find(
                            (val) =>
                              val.id === recommendedProducts.divisionIds[0]
                          ).value}
                    </Text>
                  </TouchableOpacity>
                </View>
              </AccordionT>
            </React.Fragment>
            <TouchableOpacity
              style={[
                globalStyles.pV8,
                globalStyles.borderRd8,
                globalStyles.alignItemsCenter,
                globalStyles.mT30,
                {
                  backgroundColor: checkMultiplierIsEmpty
                    ? colors['lightTheme'].grey25Opacity
                    : colors['lightTheme'].crayolaBlue,
                },
              ]}
              disabled={checkMultiplierIsEmpty}
              onPress={() => {
                fetchProducts({
                  workspaceId: selectedPrincipal?.principalWorkspaceId,
                  body: {
                    ...recommendedProducts,
                    multiplier: checkMultiplierIsEmpty
                      ? 0
                      : parseFloat(recommendedProducts.multiplier),
                  },
                });
              }}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold16,
                  {
                    color: checkMultiplierIsEmpty
                      ? colors['lightTheme'].grey
                      : colors['lightTheme'].textTertiary,
                  },
                ]}
              >
                {Strings.GENERATE}
              </Text>
            </TouchableOpacity>
          </View>
          {productsResponse?.isLoading ? (
            <ActivityIndicator
              size={'large'}
              color={colors['lightTheme'].grey25Opacity}
            />
          ) : (
            !_.isEmpty(productsList) && (
              <View
                style={[
                  globalStyles.p16,
                  globalStyles.mH12,
                  globalStyles.mT10,
                  globalStyles.borderRd8,
                  { backgroundColor: colors['lightTheme'].secondary },
                ]}
              >
                <FlatList
                  data={productsList}
                  renderItem={({ item }) => (
                    <SuggestedProductsItem
                      item={item}
                      updateQuantity={updateItemQuantity}
                    />
                  )}
                  ItemSeparatorComponent={() => (
                    <Divider style={[globalStyles.divider]} />
                  )}
                />
              </View>
            )
          )}
        </View>
        <View
          style={[
            globalStyles.width100,
            globalStyles.p12,
            globalStyles.topBorderR8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <TouchableOpacity
            style={[
              globalStyles.pH12,
              globalStyles.pV12,
              globalStyles.borderRd8,
              { backgroundColor: colors['lightTheme'].crayolaBlue },
            ]}
            onPress={createOrder}
            disabled={productsList?.every((x) => x.recommendedQty === 0)}
          >
            <Text
              style={[
                globalStyles.textAlignCenter,
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].textTertiary },
              ]}
            >
              {Strings.ADD_TO_CART}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <CongratulationsCartModal
        ordersCount={productsList?.length}
        ref={congratulationsCartModalRef}
        navigateToOrders={() => {
          hideCongratulationsCartModal();
          navigateToOrder();
        }}
        isRecommended={true}
      />

      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        activeOffsetX={activeOffsetX}
        activeOffsetY={activeOffsetY}
        backdropComponent={Backdrop}
        handleIndicatorStyle={{
          height: 0,
        }}
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <TouchableOpacity
            style={[globalStyles.pR12]}
            onPress={handleCloseModalPress}
          >
            <Text
              style={[
                globalStyles.textAlignRight,
                globalStyles.poppinBold16,
                {
                  color: colors['lightTheme'].grey50Opacity,
                },
              ]}
            >
              {Strings.DONE}
            </Text>
          </TouchableOpacity>
          <Picker
            selectedValue={getSelectedPickerValue()}
            onValueChange={(itemValue, itemIndex) => {
              updateOnPickerValueChange(itemValue);
            }}
          >
            {getListComponent}
          </Picker>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};
