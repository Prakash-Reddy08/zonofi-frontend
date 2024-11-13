import {
  AddProduct,
  AddProductScreenEnum,
  AnimatedTextInput,
  colors,
  formatToIndianCurrency,
  globalStyles,
  InputKeyboardType,
  Strings,
  Text,
  useAddProductContext,
  valueRequired,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { MultiItemInput } from './multi-item-input';

interface ProductEditFormProps {
  onCategoryInputPress: () => void;
}

export const ProductEditForm: React.FC<ProductEditFormProps> = ({
  onCategoryInputPress,
}) => {
  const { product, setProduct, onPushScreen } = useAddProductContext();

  const onUpdateProductInfo = (key: string, value: string) => {
    setProduct((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const inputs = React.useMemo(() => {
    const items: any[] = [
      {
        type: 'text',
        key: 'title',
        label: 'Product Title*',
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'description',
        label: 'Description',
        multiline: true,
        numberOfLines: 2,
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'sku',
        label: 'Sku',
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'price',
        label: 'Price',
        prefix: '₹',
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'category',
        label: 'Category',
        validationRules: [valueRequired],
      },
    ];
    return items;
  }, []);

  return (
    <View style={[globalStyles.gap16, globalStyles.pH16]}>
      <View
        style={[
          globalStyles.gap16,
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {inputs.map((inputProps) => {
          if (inputProps.key === 'category') {
            return (
              <MultiItemInput
                onPress={onCategoryInputPress}
                inputs={product.category}
              />
            );
          }

          return (
            <AnimatedTextInput
              {...inputProps}
              value={product?.[inputProps.key as keyof AddProduct]}
              onChangeText={(text) => {
                const changedText =
                  inputProps?.key === 'invoiceAmount'
                    ? formatToIndianCurrency(text)
                    : text;
                onUpdateProductInfo(inputProps.key, changedText);
              }}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
              checkFocus={false}
            />
          );
        })}
      </View>
      <TouchableOpacity
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.gap16,
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
        onPress={() => onPushScreen(AddProductScreenEnum.OTHER_DETAILS)}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {Strings.OTHER_DETAILS_OPTIONAL}
        </Text>
        <Icon
          type={'antdesign'}
          name="right"
          size={18}
          color={colors['lightTheme'].midGrey}
        />
      </TouchableOpacity>
    </View>
  );
};
