import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Keyboard,
  StyleSheet,
  TextInput as RNTextInput,
  View,
} from 'react-native';
import {
  CatalogueView,
  ComOrderDataLine,
  getCatalogConfig,
  useAppSelector,
  useGetLoggedInUserType,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase, uniq } from 'lodash';
import { PNGS, SVGS } from '../../assets';
import { ThreeVerticalSectionsCard } from '../../bottom-navigation-stack';
import { Strings } from '../../locales';
import { Tag, Text, TextInput, TouchableEvent } from '../../common';
import { colors, globalStyles } from '../../styles';
import { OrderEditActionType } from '../../types';
import { AddToOrder } from './add-to-order';
import { LineDiscountDetails } from './line-discount-details';
import { getFormattedAmount, isIos } from '@zonofi/common';
import { i18nService } from '@zonofi/i18n';

const size = 46;
interface Props {
  // data
  data: ComOrderDataLine;
  isEditable: boolean;
  isRemapable: boolean;
  //actions
  onSave?: (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => void;
  onDelete?: (item: ComOrderDataLine) => void;
  onRemap?: (orderLine: ComOrderDataLine) => void;
  onOpenDiscountModal?: (line: ComOrderDataLine) => void;
  onOpenOrderLineDetailModal?: (line: ComOrderDataLine) => void;
}

export const ProductEditCard: React.FC<Props> = ({
  data,
  onSave,
  onDelete,
  isEditable,
  isRemapable,
  onRemap,
  onOpenDiscountModal,
  onOpenOrderLineDetailModal,
}) => {
  const [price, setPrice] = React.useState(data.price.toString());
  const [isEdit, setIsEdit] = React.useState(false);
  const [isAddToOrderFocus, setIsAddOrderFocus] = React.useState(false);
  const priceTextInputRef = React.useRef<RNTextInput>(null);
  const addToOrderRef = React.useRef<RNTextInput>(null);
  const isShowImage =
    useAppSelector(getCatalogConfig) === CatalogueView.ListWithImagesView;
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const isUserPermittedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  const isPriceOrDiscountEdit =
    !isDistributor &&
    isEditable &&
    isUserPermittedToEditPrice &&
    Boolean(data.productVariantId);

  const promotions = React.useMemo(
    () => uniq(data?.promotionNames) || [],
    [data?.promotionNames]
  );

  const onChangePrice = (price: string) => {
    setPrice(price);
  };

  const onHandleAddToOrderFocus = (isFocus: boolean) => {
    setIsAddOrderFocus(isFocus);
  };
  const onUpdatePrice = () => {
    onSave?.(
      {
        ...data,
        newPrice: Number(price),
      },
      true,
      OrderEditActionType.PRICE
    );
    setIsEdit(false);
  };

  const onFocus = () => {
    setIsEdit(true);
  };

  React.useEffect(() => {
    setPrice(String(data.newPrice));
  }, [data]);

  React.useEffect(() => {
    const onKeyboardHide = () => {
      if (isEdit) {
        priceTextInputRef.current?.blur();
      }
      if (isAddToOrderFocus) {
        addToOrderRef.current?.blur();
      }
    };
    const hideListener = Keyboard.addListener(
      'keyboardDidHide',
      onKeyboardHide
    );

    return () => {
      hideListener.remove();
    };
  }, [isEdit, isAddToOrderFocus]);

  return (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.p12,
        globalStyles.gap12,
        globalStyles.mV4,
        globalStyles.mH16,
        globalStyles.borderRd12,
        globalStyles.borderWidth1,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
    >
      {isShowImage && (
        <View
          style={[
            globalStyles.p6,
            globalStyles.borderRd4,
            globalStyles.borderWidth1,
            globalStyles.alignSelfFlexStart,
            { borderColor: colors['lightTheme'].snowColor },
          ]}
        >
          <Image
            style={{ width: size, height: size }}
            source={
              data?.assetUrl
                ? { uri: `${data.assetUrl}` }
                : (PNGS.DefaultProductImg as ImageSourcePropType)
            }
            resizeMode="contain"
          />
        </View>
      )}
      <ThreeVerticalSectionsCard
        border={true}
        isShowDefaultContainerStyle={false}
        containerStyles={[
          { marginVertical: 0, marginHorizontal: 0 },
          globalStyles.flex1,
        ]}
        firstSection={
          <View style={globalStyles.flexRowAlStartJcSpaceBetn}>
            <View style={[globalStyles.flexColumn]}>
              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.flexWrap,
                  {
                    rowGap: 0,
                    columnGap: 8,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    {
                      color: data.productVariantId
                        ? colors['lightTheme'].primaryTextBlack
                        : colors['lightTheme'].danger,
                    },
                  ]}
                >
                  {data?.productVariantId
                    ? startCase(camelCase(data.title))
                    : Strings.UNMAPPED}
                </Text>
                {isRemapable && (
                  <TouchableEvent
                    onPress={() => {
                      onRemap?.(data);
                    }}
                  >
                    <SVGS.Replace />
                  </TouchableEvent>
                )}
              </View>
              {Boolean(data.uploadedProductName) && (
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {`Parsed: ${startCase(camelCase(data.uploadedProductName))}`}
                </Text>
              )}
              <View
                style={[
                  globalStyles.flexRow,
                  globalStyles.mT2,
                  globalStyles.flexWrap,
                ]}
              >
                {promotions?.map((promotionName, index) => (
                  <View key={index} style={globalStyles.flexRowAlCenter}>
                    <Tag
                      containerStyle={[
                        globalStyles.alignSelfFlexStart,
                        globalStyles.gap2,
                      ]}
                      variant="small"
                      iconLeft={<SVGS.PromotionPurple />}
                      backgroundColor={colors['lightTheme'].classicPurple}
                      text={promotionName}
                      textColor={colors['lightTheme'].lightPurple}
                    />
                    {(index !== promotions.length - 1 ||
                      (isPriceOrDiscountEdit &&
                        !data?.lineDiscount?.discount)) && (
                      <Text
                        style={[
                          globalStyles.ttHovesMedium12,
                          globalStyles.mH2,
                          { color: colors['lightTheme'].black },
                        ]}
                      >
                        {Strings.DOT_SEPERATOR_M}
                      </Text>
                    )}
                  </View>
                ))}
                {isPriceOrDiscountEdit && !data?.lineDiscount?.discount && (
                  <TouchableEvent onPress={() => onOpenDiscountModal?.(data)}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        { color: colors['lightTheme'].brandiesBlue },
                      ]}
                    >
                      {Strings.PLUS_DISCOUNT}
                    </Text>
                  </TouchableEvent>
                )}
              </View>

              {!!data?.productVariantId && !!data?.lineDiscount?.discount && (
                <LineDiscountDetails
                  discount={data?.lineDiscount}
                  price={data?.price}
                  qnty={data?.newQty}
                  isEdit={isPriceOrDiscountEdit}
                  onRemoveDiscount={() => {
                    onSave?.(
                      {
                        ...data,
                        discount: 0,
                        discountType: data?.lineDiscount?.discountType,
                      },
                      false,
                      OrderEditActionType.DISCOUNT
                    );
                  }}
                />
              )}
            </View>
          </View>
        }
        secondSection={
          <View
            style={[
              globalStyles.flexRowAlStartJcSpaceBetn,
              globalStyles.mT12,
              globalStyles.gap8,
            ]}
          >
            <View style={[isEditable && globalStyles.gap4]}>
              {isPriceOrDiscountEdit ? (
                <View style={[styles.priceContainer]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium15,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {i18nService.getCurrencySymbol()}
                  </Text>
                  <TextInput
                    ref={priceTextInputRef}
                    style={styles.priceTextInput}
                    value={`${
                      isEdit
                        ? i18nService
                            .convertToMajorCurrency(Number(price))
                            .toString()
                        : i18nService.convertToMajorCurrency(data.newPrice)
                    }`}
                    onChangeText={(text) => {
                      onChangePrice(text);
                    }}
                    keyboardType="numeric"
                    textAlign="left"
                    onBlur={onUpdatePrice}
                    onFocus={onFocus}
                  />
                </View>
              ) : (
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {getFormattedAmount(data.newPrice)}
                </Text>
              )}
            </View>
            <View style={[globalStyles.flex1, isEditable && globalStyles.gap4]}>
              {isEditable && data?.productVariantId ? (
                <View style={[globalStyles.mL8]}>
                  <AddToOrder
                    ref={addToOrderRef}
                    isDelete={false}
                    data={data}
                    onSave={onSave}
                    onDelete={onDelete}
                    onHandleFocus={onHandleAddToOrderFocus}
                  />
                </View>
              ) : (
                <View style={globalStyles.flexRowAlCenter}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      globalStyles.mL8,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {getFormattedAmount(data?.quantity * data?.newPrice || 0)}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      globalStyles.mL8,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {data.quantity || '0'}
                  </Text>
                </View>
              )}
            </View>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  priceContainer: {
    ...globalStyles.flexRowAlCenter,
    ...globalStyles.borderWidth1,
    ...globalStyles.borderRd8,
    ...globalStyles.pH4,
    borderColor: colors['lightTheme'].textSecondary,
  },
  priceTextInput: {
    ...globalStyles.ttHovesDemiBold16,
    paddingVertical: 0,
    color: colors['lightTheme'].textPrimary,
    width: 75,
    height: 30,
  },
  rupeeIcon: {
    marginRight: isIos() ? 2 : 0,
    marginTop: 2,
  },
});
