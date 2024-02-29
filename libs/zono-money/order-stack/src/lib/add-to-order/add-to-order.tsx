import { ProductQuantityInfo, ThemeContext, colors } from '@zonofi/shared';
import { EditedOrderLine, ProductVariant } from '@zonofi/zono-money-store';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  FlexAlignType,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface AddToOrderProps {
  product?: ProductVariant;
  productInOrder: EditedOrderLine;
  setOrderData?: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditedOrderLine,
    poFileLineId?: string,
    fromAddProduct?: boolean
  ) => void;
  showDelete?: boolean;
  alignment?: FlexAlignType;
  fromPoDetails?: boolean;
  editable?: boolean;
  showInfo?: boolean;
  fromAddProduct?: boolean;
  showUom?: boolean;
}

export const AddToOrder: React.FC<AddToOrderProps> = ({
  product,
  productInOrder,
  setOrderData,
  showDelete = true,
  alignment,
  fromPoDetails = false,
  editable = false,
  showInfo = false,
  fromAddProduct = false,
  showUom = false,
}) => {
  const { theme } = useContext(ThemeContext);

  const [value, setValue] = useState(productInOrder?.newQty?.toString());
  const [moqError, setMoqError] = useState(false);
  const [justMounted, setJustMounted] = useState(true);

  const productMOQ = useMemo(
    () => productInOrder?.minOrderQty || 1,
    [productInOrder]
  );

  const onIncrement = () => {
    const newLineData: EditedOrderLine = { ...productInOrder };
    if (productInOrder?.newQty) {
      newLineData.newQty = productInOrder?.newQty + productMOQ;
      newLineData.isEdited = true;
      // newLineData.orderedAmt = productInOrder?.pts * newLineData?.newQty;
    }
    setOrderData &&
      setOrderData(
        'updateLine',
        productInOrder?.productVariant?.id,
        newLineData,
        productInOrder?.poFileLineId,
        fromAddProduct
      );
  };

  const onDecrement = () => {
    const newLineData: EditedOrderLine = { ...productInOrder, isEdited: true };

    if (productInOrder?.newQty && productInOrder?.newQty <= productMOQ) {
      setMoqError(true);
      setTimeout(() => {
        setMoqError(false);
      }, 2500);
    } else {
      if (
        productInOrder?.newQty &&
        productInOrder?.newQty !== 0 &&
        !(productInOrder?.newQty - productMOQ < productMOQ)
      ) {
        newLineData.newQty = productInOrder?.newQty - productMOQ;
        // newLineData.orderedAmt = productInOrder?.pts * newLineData?.newQty;
      }
      if (newLineData.newQty === 0) {
        setOrderData &&
          setOrderData(
            'deleteLine',
            productInOrder?.productVariant?.id,
            newLineData,
            productInOrder?.poFileLineId,
            fromAddProduct
          );
      } else {
        setOrderData &&
          setOrderData(
            'updateLine',
            productInOrder?.productVariant?.id,
            newLineData,
            productInOrder?.poFileLineId,
            fromAddProduct
          );
      }
    }
  };

  const onEditQty = () => {
    const newLineData: EditedOrderLine = { ...productInOrder };
    if (productInOrder?.newQty && value) {
      // newQty should be multiplier of productMOQ;
      newLineData.newQty = Math.ceil(Number(value) / productMOQ) * productMOQ;
      newLineData.isEdited = true;
    }
    if (newLineData?.newQty === 0) {
      setOrderData &&
        setOrderData(
          'deleteLine',
          productInOrder?.productVariant?.id,
          productInOrder,
          productInOrder?.poFileLineId
        );
    } else {
      if (Number(value) < productMOQ) {
        setMoqError(true);
        setTimeout(() => {
          setMoqError(false);
        }, 2500);
        setValue(
          (Math.ceil(Number(value) / productMOQ) * productMOQ)?.toString()
        );
      } else {
        setOrderData &&
          setOrderData(
            'updateLine',
            productInOrder?.productVariant?.id,
            newLineData,
            productInOrder?.poFileLineId,
            fromAddProduct
          );
      }
    }
  };

  const handleBlur = () => {
    if (!justMounted) {
      onEditQty();
    } else {
      setJustMounted(false);
    }
  };

  const onAdd = () => {
    if (product) {
      let disc = 0;
      if (product?.promotions) {
        disc = product?.promotions[0]?.discount
          ? Number(product?.promotions[0]?.discount)
          : 0;
      }

      const newLineData: EditedOrderLine = {
        isEdited: true,
        deleted: false,
        newQty: product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
        createdAt: moment().toISOString(),
        updatedAt: moment().toISOString(),
        minOrderQty:
          product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
        orderId: 0,
        unitPrice: String(product?.price / 100 - disc),
        unitPriceWithTax: String((product?.PTR ?? 0) / 100),
        divisionId: product?.division && product?.division[0]?.divisionId,
        divisionName: (product?.division && product?.division[0]?.name) || '',
        productVariant: {
          sku: product?.sku,
          id: product?.id,
          translations: [{ name: product?.name }],
        },
        promotionIds: product?.promotions?.map(({ id }) => id),
        poFileLineId: '',
      };

      setOrderData &&
        setOrderData(
          'addLine',
          productInOrder?.productVariant?.id,
          newLineData,
          productInOrder?.poFileLineId
        );
    }
  };

  const onDelete = () => {
    setOrderData &&
      setOrderData(
        'deleteLine',
        productInOrder?.productVariant?.id,
        productInOrder,
        productInOrder?.poFileLineId,
        fromAddProduct
      );
  };

  useEffect(() => {
    setValue(productInOrder?.newQty?.toString());
  }, [productInOrder?.newQty]);

  return (
    <View style={{ alignItems: alignment }}>
      {productInOrder?.newQty ? (
        editable ? (
          <View style={styles.cartContainer}>
            {showUom && product?.baseUom && (
              <Text style={[theme.fontConfig.regular, styles.uomText]}>
                {product?.baseUom}
              </Text>
            )}
            <View style={{ flexDirection: 'column' }}>
              <View
                style={[
                  styles.counterContainer,
                  {
                    borderColor: '#DFE0E0',
                  },
                ]}
              >
                <TouchableOpacity onPress={() => onDecrement()}>
                  <Icon
                    type="antdesign"
                    name="minus"
                    color={theme?.table.underline}
                    size={20}
                    style={[styles.incrementButtons]}
                  />
                </TouchableOpacity>
                <TextInput
                  value={value}
                  onChangeText={(val) => {
                    if (isFinite(Number(val)) && Number(val) >= 0) {
                      setValue(val);
                    }
                  }}
                  onBlur={handleBlur}
                  style={[
                    styles.inputBox,
                    {
                      backgroundColor: theme?.addToCart?.input,
                    },
                  ]}
                />
                <TouchableOpacity onPress={() => onIncrement()}>
                  <Icon
                    type="antdesign"
                    name="plus"
                    size={20}
                    color={theme?.table.underline}
                    style={[styles.incrementButtons]}
                  />
                </TouchableOpacity>
              </View>

              {moqError && (
                <View
                  style={{
                    backgroundColor: theme.status.danger,
                    borderRadius: 4,
                    paddingHorizontal: '0.5vw',
                    paddingVertical: '0.2vh',
                    alignItems: 'center',
                    position: 'absolute',
                    top: '80%',
                  }}
                >
                  <Text
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: 10,
                      color: colors.white.color,
                      textAlign: 'center',
                    }}
                  >
                    Qty can’t be below product MOQ
                  </Text>
                </View>
              )}
            </View>
            {showInfo && (
              <View style={{ marginLeft: 4, marginBottom: 2 }}>
                <ProductQuantityInfo
                  orderedQty={Number(productInOrder.newQty) ?? 0}
                  uploadedQty={productInOrder.uploadedQty ?? 0}
                  minOrderQty={productInOrder.minOrderQty ?? 0}
                />
              </View>
            )}

            {showDelete ? (
              <TouchableOpacity
                onPress={() => onDelete()}
                style={{ marginLeft: 5, marginRight: 5, alignItems: 'center' }}
              >
                <Icon name="trash" type="evilicon" size={24} color="#EA0500" />
              </TouchableOpacity>
            ) : null}
          </View>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
                marginRight: 2,
              }}
            >
              {productInOrder.newQty}
            </Text>
            {showInfo && (
              <ProductQuantityInfo
                orderedQty={Number(productInOrder.newQty) ?? 0}
                uploadedQty={productInOrder.uploadedQty ?? 0}
                minOrderQty={productInOrder.minOrderQty ?? 0}
              />
            )}
          </View>
        )
      ) : fromPoDetails ? null : (
        <Pressable
          onPress={onAdd}
          disabled={false}
          style={{
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderColor: theme?.table.underline,
            borderWidth: 1,
            borderRadius: 4,
          }}
        >
          <Text
            style={[
              theme.fontConfig.medium,
              {
                fontSize: 14,
                color: theme?.table.underline,
              },
            ]}
          >
            Add to Order
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  counterContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    minWidth: 120,
  },
  incrementButtons: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'rgba(68, 129, 180, 0.05)',
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  uomText: {
    color: '#BFC0C2',
    fontSize: 14,
    textAlign: 'center',
    minWidth: 35,
  },
  inputBox: {
    width: wp(3.5),
    height: hp(3.5),
    display: 'flex',
    padding: 3,
    textAlign: 'center',
    alignSelf: 'center',
    fontSize: 14,
    flex: 1,
  },
});

export default AddToOrder;
