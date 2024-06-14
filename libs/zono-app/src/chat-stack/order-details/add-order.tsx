import { TextInput, View } from 'react-native';
import { OrderDataLine } from '../../types';
import { colors, globalStyles } from '../../styles';
import { GradientButton } from '../../common';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { InputKeyboardType } from '@zonofi/seller-rtk-store';

interface Props {
  data: OrderDataLine;
  onSave: (updatedLine: OrderDataLine, isPriceUpdated?: boolean) => void;
  onDelete: (item: OrderDataLine) => void;
  isLoading?: boolean;
}
const INPUT_WIDTH = 50;
export const AddToOrder: React.FC<Props> = ({
  data,
  onSave,
  onDelete,
  isLoading,
}) => {
  const [isEdit, setIsEdit] = React.useState(false);
  const [quantity, setQuantity] = React.useState(data.quantity);

  const productMOQ = React.useMemo(() => data?.moq || 1, [data]);
  const updateQuantity = () => {
    if (quantity) {
      onSave({ ...data, newQty: quantity });
    } else {
      // delete
      onDelete(data);
    }
  };

  const onIncrease = () => {
    onSave({ ...data, newQty: data.quantity + 1 });
  };

  const onDecrease = () => {
    if (data.quantity - 1 >= productMOQ) {
      onSave({ ...data, newQty: data.quantity - 1 });
    }
  };

  React.useEffect(() => {
    setQuantity(data.quantity);
  }, [data.quantity]);
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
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
        isMoq={quantity <= data.moq}
        isLoading={isLoading}
        onPress={onDecrease}
      />
      <View style={[globalStyles.pH2]}>
        <TextInput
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
          onBlur={() => {
            updateQuantity();
            setIsEdit(false);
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
  );
};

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
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].transparent,
          borderRadius: 50,
        },
      ]}
      gradientColor={[colors['lightTheme'].white, colors['lightTheme'].white]}
      disabled={isLoading || isMoq}
    />
  );
};
