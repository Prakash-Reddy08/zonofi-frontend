import {
  AddProductScreenEnum,
  colors,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { TouchableOpacity, View } from 'react-native';

interface Props {}

export const ProductInfoTabBar: React.FC<Props> = () => {
  const { currentScreen, onPushScreen } = useAddProductContext();
  const action = [
    {
      text: Strings.PRODUCT_INFO,
      isSelected: currentScreen === AddProductScreenEnum.PRODUCT_INFO,
      onPress: () => onPushScreen(AddProductScreenEnum.PRODUCT_INFO, false),
    },
    {
      text: Strings.PRODUCT_MEDIA,
      isSelected: currentScreen === AddProductScreenEnum.UPLOAD_MEDIA,
      onPress: () => onPushScreen(AddProductScreenEnum.UPLOAD_MEDIA, false),
    },
  ];
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
      {action.map((item, key) => (
        <TouchableOpacity
          style={[
            globalStyles.pV16,
            globalStyles.flex1,
            {
              backgroundColor: item.isSelected
                ? colors['lightTheme'].black
                : colors['lightTheme'].grey,
            },
          ]}
          disabled={item.isSelected}
          onPress={item.onPress}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.textAlignCenter,
              {
                color: item.isSelected
                  ? colors['lightTheme'].white
                  : colors['lightTheme'].black,
              },
            ]}
          >
            {item.text}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
