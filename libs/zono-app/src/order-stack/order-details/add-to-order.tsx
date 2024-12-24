import { TextInput, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { GradientButton } from '../../common';
import Icon from 'react-native-easy-icon';
import React, { ForwardedRef } from 'react';
import { ComOrderDataLine, ProductVariants } from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { InputKeyboardType, OrderEditActionType } from '../../types';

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
}
const INPUT_WIDTH = 36;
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
    }: Props,
    ref: ForwardedRef<TextInput>
  ) => {
    const [isEdit, setIsEdit] = React.useState(false);
    const [quantity, setQuantity] = React.useState(data?.quantity);
    const productMOQ = React.useMemo(() => data?.moq || 1, [data]);

    const updateQuantity = () => {
      if (quantity) {
        onSave(
          { ...data, newQty: quantity },
          false,
          OrderEditActionType.QUANTITY
        );
      } else {
        // delete
        onDelete(data);
      }
    };

    const onIncrease = () => {
      onSave(
        { ...data, newQty: data.quantity + productMOQ },
        false,
        OrderEditActionType.QUANTITY
      );
    };

    const onDecrease = () => {
      if (data.quantity - productMOQ >= productMOQ) {
        onSave(
          { ...data, newQty: data.quantity - productMOQ },
          false,
          OrderEditActionType.QUANTITY
        );
      }
    };

    React.useEffect(() => {
      setQuantity(data.quantity);
    }, [data.quantity]);

    return data?.quantity ? (
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceEve,
          globalStyles.borderRd16,
          {
            borderWidth: 1.5,
            borderBottomWidth: 3,
            borderRadius: 50,
            borderColor: colors['lightTheme'].black,
          },
        ]}
      >
        <QuantityButton
          type={'minus'}
          isMoq={quantity <= productMOQ}
          isLoading={isLoading}
          onPress={onDecrease}
        />
        <View>
          <TextInput
            ref={ref}
            onChangeText={(value) => {
              setIsEdit(true);
              setQuantity(Number(value));
            }}
            editable={!isLoading}
            value={isEdit ? quantity?.toString() : data?.quantity?.toString()}
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.padding0,
              globalStyles.textAlignCenter,
              {
                color: isLoading
                  ? colors['lightTheme'].grey
                  : colors['lightTheme'].textPrimary,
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
        </View>
        <QuantityButton
          type={'plus'}
          isMoq={false}
          isLoading={isLoading}
          onPress={onIncrease}
        />
      </View>
    ) : (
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
        text={isRemap ? Strings.MAP_PRODUCT : Strings.PLUS_ADD}
        containerStyle={[
          globalStyles.pH12,
          globalStyles.pV2,
          globalStyles.alignItemsCenter,
          {
            borderWidth: 1.5,
            borderBottomWidth: 3,
            borderRadius: 50,
            borderColor: 'black',
          },
        ]}
        gradientColor={[colors['lightTheme'].white, colors['lightTheme'].white]}
        textStyle={[
          globalStyles.ttHovesDemiBold14,
          globalStyles.textAlignCenter,
          // globalStyles.mT2,
          { color: colors['lightTheme'].black },
        ]}
      />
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
  isLoading,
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
              : colors['lightTheme'].black
          }
          size={22}
        />
      }
      containerStyle={[
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        globalStyles.borderWidth1,
        globalStyles.borderRd50,
        globalStyles.mT2,
        {
          borderColor: colors['lightTheme'].transparent,
        },
      ]}
      gradientColor={[colors['lightTheme'].white, colors['lightTheme'].white]}
      disabled={isLoading || isMoq}
    />
  );
};
