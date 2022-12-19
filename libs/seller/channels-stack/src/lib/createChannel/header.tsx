import { useNavigation } from '@react-navigation/native';
import { Text, Pressable, View, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import _ from 'lodash';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
//TO-DO
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/shared';

export default () => {
  const navigation = useNavigation();

  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { h1 } = fontSize;

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Pressable
          onPress={() => {
            //TO-DO
            //@ts-ignore
            // navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
            //   screen: SELLER_NATIVE_APP_ROUTES.CUSTOMERS_SCREEN,
            // });
          }}
        >
          <Icon
            type="ionicon"
            name="chevron-back"
            color={colors.white}
            size={32}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: wp(2),
            }}
          />
        </Pressable>
        <Text
          style={[
            fonts.regular,
            h1,
            styles.marginLeftStyles,
            { color: colors.white },
          ]}
        >
          Create new channel
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#020203',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hvp(80),
    paddingTop: hvp(20),
    paddingHorizontal: -wp(3),
  },
  marginLeftStyles: {
    marginLeft: -10,
  },
});
