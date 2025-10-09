import React, { useRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { getBackgroundColor } from '@zonofi/chats-common';
import {
  IAddProduct,
  AddProductScreenEnum,
  AnimatedTextInput,
  colors,
  globalStyles,
  InputKeyboardType,
  SelectInput,
  Strings,
  Tag,
  Text,
  useAddProductContext,
  SellerActionStackParamList,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import {
  ValidationRule,
  amountValidate,
  isIos,
  valueRequired,
} from '@zonofi/common';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { i18nService } from '@zonofi/i18n';

interface ProductEditFormProps {
  onCategoryInputPress: () => void;
}
interface InputItem {
  type: string;
  keyVal: keyof IAddProduct;
  label: string;
  multiline?: boolean;
  numberOfLines?: number;
  validationRules?: ValidationRule[];
  prefix?: string;
  keyboardType?: InputKeyboardType;
  textInputheight?: number;
  maxLength?: number;
  requireCount?: boolean;
  validateInput?: ValidationRule;
}

export const ProductEditForm: React.FC<ProductEditFormProps> = ({
  onCategoryInputPress,
}) => {
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const { product, setProduct, onPushScreen } = useAddProductContext();
  const { params } =
    useRoute<RouteProp<SellerActionStackParamList, 'AddProductScreen'>>();
  const onUpdateProductInfo = (key: keyof IAddProduct, value: string) => {
    let updatedVal = value;
    if (key === 'price') {
      updatedVal = value;
    }
    setProduct((prev) => ({
      ...prev,
      [key]: updatedVal,
    }));
  };

  const inputs: InputItem[] = React.useMemo(
    () => [
      {
        type: 'text',
        keyVal: 'title',
        label: ' Product Title* ',
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        keyVal: 'description',
        label: ' Description ',
        multiline: true,
        numberOfLines: 2,
        textInputheight: 150,
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        keyVal: 'price',
        label: ' Selling Price* ',
        prefix: i18nService.getCurrencySymbol(),
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired],
        validateInput: amountValidate,
      },
      {
        type: 'text',
        keyVal: 'sku',
        label: ' SKU Code* ',
        maxLength: 12,
        validationRules: [valueRequired],
        editable: !params?.id,
        requireCount: true,
      },
      {
        type: 'text',
        keyVal: 'category',
        label: ' Category* ',
        validationRules: [
          ...(params?.isForCurrentCustomer ? [valueRequired] : []),
        ],
      },
    ],
    [params]
  );

  return (
    <KeyboardAwareScrollView
      ref={scrollViewRef}
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={isIos() ? 80 : 100}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      showsVerticalScrollIndicator={false}
    >
      <View style={[globalStyles.gap16, globalStyles.pH16]}>
        <View
          style={[
            globalStyles.gap16,
            globalStyles.p16,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {inputs.map((inputProps) => {
            if (inputProps.keyVal === 'category') {
              return (
                <SelectInput
                  key={inputProps.keyVal}
                  onPress={onCategoryInputPress}
                  isEmpty={!product.category.length}
                  placeholderText=" Category* "
                  borderColor={colors['lightTheme'].textSecondary}
                  labeltextColor={colors['lightTheme'].textSecondary}
                  labelTextStyle={globalStyles.ttHovesMedium14.fontFamily}
                  children={product.category.map((item, index) => {
                    const categoryName =
                      item?.categoryHeirarchy?.split('-')?.at(-1) || '';
                    const bg = getBackgroundColor(categoryName);
                    return (
                      <Tag
                        key={index}
                        text={categoryName}
                        textColor="#00000099"
                        backgroundColor={bg}
                      />
                    );
                  })}
                />
              );
            }

            return (
              <AnimatedTextInput
                key={inputProps.keyVal}
                value={
                  product?.[
                    inputProps.keyVal as keyof Omit<IAddProduct, 'category'>
                  ]
                }
                onChangeText={(text) => {
                  onUpdateProductInfo(inputProps.keyVal, text);
                }}
                labelText={globalStyles.ttHovesMedium14.fontFamily}
                bordercolor={colors['lightTheme'].textSecondary}
                labeltextColor={colors['lightTheme'].textSecondary}
                textFontStyle={globalStyles.ttHovesMedium16}
                errorTextStyle={globalStyles.textAlignLeft}
                checkFocus={false}
                containerStyle={[
                  globalStyles.flex1,
                  isIos() ? globalStyles.pV2 : globalStyles.pV0,
                ]}
                validateInput={
                  inputProps.keyVal === 'price'
                    ? inputProps.validateInput
                    : undefined
                }
                {...inputProps}
              />
            );
          })}
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.gap16,
            globalStyles.p16,
            globalStyles.borderRd12,
            globalStyles.mB16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
          onPress={() => onPushScreen(AddProductScreenEnum.OTHER_DETAILS)}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].primaryTextBlack },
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
    </KeyboardAwareScrollView>
  );
};
