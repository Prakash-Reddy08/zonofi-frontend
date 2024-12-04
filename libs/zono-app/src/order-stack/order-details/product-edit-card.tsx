import { getCalculatedAmount } from '@zonofi/common';
import {
  ComOrderDataLine,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase, uniq } from 'lodash';
import React from 'react';
import { Keyboard, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../assets';
import { ThreeVerticalSectionsCard } from '../../bottom-navigation-stack';
import { Tag, Text } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { AddToOrder } from './add-to-order';
import { useGetIsUserPermitted } from '../../hooks';
import { OrderEditActionType } from '../../types';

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
  const priceTextInputRef = React.useRef(null);
  const addToOrderRef = React.useRef(null);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const isUserPermittedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  const isPriceOrDiscountEdit =
    !isDistributor &&
    isEditable &&
    isUserPermittedToEditPrice &&
    Boolean(data.productVariantId);

  const onChangePrice = (price: string) => {
    setPrice(price);
  };

  const onHandleAddToOrderFocus = (isFocus: boolean) => {
    setIsAddOrderFocus(isFocus);
  };
  const onUpdatePrice = () => {
    onSave(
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
        globalStyles.borderRd8,
        globalStyles.mH16,
        globalStyles.pV4,
        globalStyles.pH12,
        globalStyles.mV4,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <ThreeVerticalSectionsCard
        border={true}
        isShowDefaultContainerStyle={false}
        firstSection={
          <View style={globalStyles.flexRowAlStartJcSpaceBetn}>
            <View style={[globalStyles.flexColumn]}>
              {!isEmpty(data?.promotionNames) && (
                <View
                  style={[
                    globalStyles.flexRow,
                    globalStyles.flexWrap,
                    globalStyles.gap8,
                  ]}
                >
                  {uniq(data.promotionNames)?.map((promotionName) => (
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
                  ))}
                </View>
              )}
              <View style={[globalStyles.flexRow, globalStyles.gap8]}>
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
                    : 'Unmapped'}
                </Text>
                {isRemapable && (
                  <TouchableOpacity
                    style={globalStyles.mT4}
                    onPress={() => {
                      onRemap(data);
                    }}
                  >
                    <SVGS.Replace />
                  </TouchableOpacity>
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
              {data?.productVariantId && data?.lineDiscount?.discount && (
                <LineDiscountDetails
                  data={data}
                  isEdit={isPriceOrDiscountEdit}
                  onRemoveDiscount={() => {
                    onSave(
                      {
                        ...data,
                        discount: 0,
                        // @ts-ignore
                        discountType: data?.lineDiscount?.discountType,
                      },
                      false,
                      OrderEditActionType.DISCOUNT
                    );
                  }}
                />
              )}
            </View>
            {isEditable && (
              <TouchableOpacity
                onPress={() => {
                  onDelete(data);
                }}
              >
                <Icon
                  name="close"
                  type="antdesign"
                  size={20}
                  color={colors['lightTheme'].textPrimaryGrey}
                />
              </TouchableOpacity>
            )}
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
            <View
              style={[globalStyles.flex1, isEditable && globalStyles.gap10]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.TOTAL_AMNT.slice(0, -2)}
              </Text>
              <TouchableOpacity
                activeOpacity={data?.productVariantId ? 0.4 : 1}
                style={[globalStyles.flexRow, globalStyles.gap4]}
                disabled={Boolean(!data?.productVariantId)}
                onPress={() => {
                  onOpenOrderLineDetailModal &&
                    onOpenOrderLineDetailModal(data);
                }}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {getCalculatedAmount(
                    String(data?.discountedTotal || data?.total || 0)
                  )}
                </Text>
                {onOpenOrderLineDetailModal && (
                  <Icon
                    type={'feather'}
                    name={'info'}
                    size={15}
                    style={[globalStyles.pT2]}
                    color={colors['lightTheme'].black}
                  />
                )}
              </TouchableOpacity>
            </View>
            <View style={[globalStyles.flex1, isEditable && globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.PTS}
              </Text>
              {isPriceOrDiscountEdit ? (
                <TextInput
                  ref={priceTextInputRef}
                  style={[
                    globalStyles.flex1,
                    globalStyles.borderWidth1,
                    globalStyles.borderRd8,
                    globalStyles.pR2,
                    globalStyles.pH8,
                    globalStyles.ttHovesDemiBold16,
                    {
                      paddingVertical: 0,
                      borderColor: colors['lightTheme'].textSecondary,
                      color: colors['lightTheme'].textPrimary,
                    },
                  ]}
                  value={`₹${isEdit ? price : data.newPrice}`}
                  onChangeText={(text) => {
                    if (!isNaN(Number(text.slice(1))))
                      onChangePrice(text.slice(1));
                  }}
                  keyboardType="numeric"
                  textAlign="left"
                  onBlur={onUpdatePrice}
                  onFocus={onFocus}
                />
              ) : (
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {`₹${data.newPrice || '0'}`}
                </Text>
              )}
            </View>
            <View style={[globalStyles.flex1, isEditable && globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.mL6,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.QUANTITY}
              </Text>
              {isEditable && data?.productVariantId ? (
                <View style={[globalStyles.mH8]}>
                  <AddToOrder
                    ref={addToOrderRef}
                    data={data}
                    onSave={onSave}
                    onDelete={onDelete}
                    onHandleFocus={onHandleAddToOrderFocus}
                  />
                </View>
              ) : (
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.mL8,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {data.quantity || '0'}
                </Text>
              )}
            </View>
          </View>
        }
        thirdSection={
          Boolean(data.productVariantId) &&
          isPriceOrDiscountEdit && (
            <View style={[globalStyles.alignSelfFlexEnd, globalStyles.mT12]}>
              <TouchableOpacity onPress={() => onOpenDiscountModal(data)}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.lineHeight24,
                    globalStyles.textUnderline,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.ADD_DISCOUNT}
                </Text>
              </TouchableOpacity>
            </View>
          )
        }
      />
    </View>
  );
};

interface DiscountDetailsProps {
  data: ComOrderDataLine;
  isEdit: boolean;
  onRemoveDiscount?: () => void;
}

export const LineDiscountDetails: React.FC<DiscountDetailsProps> = ({
  data,
  isEdit,
  onRemoveDiscount,
}) => {
  const isPercentDiscount = data?.lineDiscount.discountType === 'percent';
  return (
    <View style={[globalStyles.flexRow]}>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].limeGreen },
        ]}
      >
        <Text>{`${!isPercentDiscount ? '₹' : ''} ${
          Number(data?.lineDiscount.discount) / (!isPercentDiscount ? 100 : 1)
        }${isPercentDiscount ? '%' : ''} Offer applied!`}</Text>
        {isPercentDiscount && (
          <Text>
            <Text style={{ color: colors['lightTheme'].textSecondary }}>
              {' worth '}
            </Text>
            <Text>
              {getCalculatedAmount(
                String(
                  ((data.price * data.newQty) / 100) *
                    Number(data?.lineDiscount.discount)
                )
              )}
            </Text>
          </Text>
        )}
      </Text>
      {isEdit && (
        <TouchableOpacity
          onPress={() => {
            onRemoveDiscount?.();
          }}
          style={[
            globalStyles.borderRd2,
            globalStyles.mH2,
            globalStyles.pH2,
            globalStyles.borderWidth1,
            {
              borderColor: colors['lightTheme'].textSecondaryGRey,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].danger,
              },
            ]}
          >
            {Strings.REMOVE}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
