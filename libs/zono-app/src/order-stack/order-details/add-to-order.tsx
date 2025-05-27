import {
  StyleSheet,
  TextInput as RNTextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../../styles';
import { GradientButton, Text, TextInput } from '../../common';
import Icon from 'react-native-easy-icon';
import React, { ForwardedRef } from 'react';
import {
  ComOrderDataLine,
  ProductVariants,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { InputKeyboardType, OrderEditActionType } from '../../types';
import { isUndefined } from 'lodash';
import { getFormattedAmount, isAndroid } from '@zonofi/common';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from '../../assets';
import { ToastAndroid } from 'react-native';

interface Props {
  data: ComOrderDataLine;
  onSave: (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => void;
  onDelete: (item: ComOrderDataLine) => void;
  onAddNewProduct?: (product: ProductVariants) => void;
  onRemapProduct?: (product: ProductVariants) => void;
  onHandleFocus?: (isFocus: boolean) => void;
  product?: ProductVariants;
  isLoading?: boolean;
  isRemap?: boolean;
  isDelete?: boolean;
}
const INPUT_WIDTH = 36;
const EMPTY_CART_LOADER_SIZE = 18;
const CART_LOADER_SIZE = 20;
export const AddToOrder = React.forwardRef(
  (
    {
      data,
      onSave,
      onDelete,
      onAddNewProduct,
      onRemapProduct,
      onHandleFocus,
      product,
      isLoading,
      isRemap,
      isDelete = false,
    }: Props,
    ref: ForwardedRef<RNTextInput>
  ) => {
    const [isEdit, setIsEdit] = React.useState(false);
    const [quantity, setQuantity] = React.useState(data?.quantity);
    const productMOQ = React.useMemo(() => data?.moq || 1, [data]);

    const updateQuantity = () => {
      if (quantity) {
        if (quantity.toString().length > 3 && isAndroid()) {
          ToastAndroid.show(Strings.MAX_QNTY_ALERT, ToastAndroid.SHORT);
        } else {
          onSave(
            { ...data, newQty: quantity },
            false,
            OrderEditActionType.QUANTITY
          );
        }
      } else {
        // delete
        onDelete(data);
      }
    };

    const onIncrease = () => {
      onSave(
        { ...data, newQty: data?.quantity + productMOQ },
        false,
        OrderEditActionType.QUANTITY
      );
    };

    const onDecrease = () => {
      if (data?.quantity - productMOQ >= productMOQ) {
        onSave(
          { ...data, newQty: data?.quantity - productMOQ },
          false,
          OrderEditActionType.QUANTITY
        );
      }
    };

    React.useEffect(() => {
      setQuantity(data?.quantity);
    }, [data?.quantity]);

    const DeleteButton = () => {
      return (
        <TouchableOpacity
          onPress={() => onDelete(data)}
          style={[globalStyles.padding7]}
        >
          <SVGS.Delete />
        </TouchableOpacity>
      );
    };
    return data?.quantity ? (
      <View
        style={[
          globalStyles.alignSelfFlexEnd,
          {
            gap: 6.5,
          },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
          {isDelete && <DeleteButton />}
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.borderRd16,
              {
                borderWidth: 1.5,
                borderBottomWidth: 3,
                borderRadius: 50,
                borderColor: colors['lightTheme'].black,
                backgroundColor: colors['lightTheme'].black,
              },
            ]}
          >
            <QuantityButton
              type={'minus'}
              isMoq={quantity <= productMOQ}
              isLoading={isLoading}
              onPress={onDecrease}
            />
            <View style={[globalStyles.pH2]}>
              <TextInput
                ref={ref}
                onChangeText={(value) => {
                  setIsEdit(true);
                  setQuantity(Number(value));
                }}
                editable={!isLoading}
                value={
                  isEdit ? quantity?.toString() : data?.quantity?.toString()
                }
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.padding0,
                  globalStyles.textAlignCenter,
                  {
                    color: isLoading
                      ? colors['lightTheme'].grey
                      : colors['lightTheme'].white,
                    maxWidth: INPUT_WIDTH,
                  },
                ]}
                onFocus={() => onHandleFocus && onHandleFocus?.(true)}
                onBlur={() => {
                  updateQuantity();
                  setIsEdit(false);
                  onHandleFocus && onHandleFocus?.(false);
                }}
                keyboardType={InputKeyboardType.NUMBER}
              />
              {isLoading && (
                <ActivityIndicator
                  color={colors['lightTheme'].white}
                  style={[
                    globalStyles.pT4,
                    globalStyles.alignItemsCenter,
                    globalStyles.posAbsolute,
                  ]}
                  size={CART_LOADER_SIZE}
                />
              )}
            </View>
            <QuantityButton
              type={'plus'}
              isMoq={false}
              isLoading={isLoading}
              onPress={onIncrease}
            />
          </View>
        </View>
        {!isUndefined(data?.newPrice) && (
          <Text style={[styles.linePrice, globalStyles.alignSelfFlexEnd]}>
            {getFormattedAmount(
              (isEdit ? quantity : data?.quantity) * data?.newPrice
            )}
          </Text>
        )}
      </View>
    ) : (
      <View
        style={[
          globalStyles.borderRd50,
          globalStyles.borderWidth1plus,
          {
            borderBottomWidth: 4,
            borderColor: colors['lightTheme'].black,
            backgroundColor: colors['lightTheme'].white,
            overflow: 'hidden',
          },
        ]}
      >
        <GradientButton
          onPress={() => {
            if (product) {
              if (isRemap) {
                onRemapProduct?.(product);
              } else {
                onAddNewProduct?.(product);
              }
            }
          }}
          icon={
            !isRemap ? (
              <Icon
                name={'plus'}
                type="entypo"
                color={
                  isLoading
                    ? colors['lightTheme'].silverSand
                    : colors['lightTheme'].black
                }
                size={16}
                style={[globalStyles.mR2]}
              />
            ) : undefined
          }
          eventType={isRemap ? undefined : TrackEventType.SELECTS_PRODUCTS}
          text={isRemap ? Strings.MAP_PRODUCT : Strings.ADD}
          containerStyle={[
            globalStyles.pH10,
            globalStyles.pV6,
            globalStyles.alignItemsCenter,
            globalStyles.borderRd16,
          ]}
          gradientColor={[
            colors['lightTheme'].white,
            colors['lightTheme'].white,
          ]}
          isLoading={isLoading}
          loaderColor={colors['lightTheme'].black}
          loaderStyle={[globalStyles.pH16]}
          loaderSize={EMPTY_CART_LOADER_SIZE}
          textStyle={[
            globalStyles.ttHovesDemiBold13,
            globalStyles.textAlignCenter,
            { color: colors['lightTheme'].black },
          ]}
          disabled={isLoading}
        />
      </View>
    );
  }
);

interface QuantityButtonProps {
  type: 'minus' | 'plus';
  isMoq: boolean;
  isLoading?: boolean;
  onPress: () => void;
}

const QuantityButton: React.FC<QuantityButtonProps> = ({
  type,
  isMoq,
  isLoading = false,
  onPress,
}) => {
  return (
    <GradientButton
      onPress={onPress}
      text=""
      icon={
        <Icon
          name={type}
          type="antdesign"
          color={
            isLoading || isMoq
              ? colors['lightTheme'].silverSand
              : colors['lightTheme'].white
          }
          size={21}
        />
      }
      containerStyle={[
        globalStyles.pH4,
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        globalStyles.pV2,
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].transparent,
          borderRadius: 50,
        },
      ]}
      gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
      disabled={isLoading || isMoq}
    />
  );
};

const styles = StyleSheet.create({
  linePrice: {
    ...globalStyles.ttHovesMedium12,
    ...globalStyles.mR4,
    color: colors['lightTheme'].primaryTextBlack,
  },
});
