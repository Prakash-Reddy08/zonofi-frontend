import {
  AddProductScreenEnum,
  colors,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { StyleSheet } from 'react-native';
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
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.borderBWith1,
        globalStyles.mB16,
        {
          backgroundColor: colors['lightTheme'].white,
          borderBottomColor: colors['lightTheme'].chineseWhite,
        },
      ]}
    >
      {action.map((item, key) => (
        <TouchableOpacity
          key={key}
          style={[
            globalStyles.pB16,
            globalStyles.flex1,
            item.isSelected ? styles.selectedTab : styles.tab,
          ]}
          disabled={item.isSelected}
          onPress={item.onPress}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.textAlignCenter,
              globalStyles.alignSelfCenter,
              {
                color: item.isSelected
                  ? colors['lightTheme'].black
                  : colors['lightTheme'].textPrimaryGrey,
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

const styles = StyleSheet.create({
  selectedTab: {
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingHorizontal: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: colors['lightTheme'].transparent,
  },
});
