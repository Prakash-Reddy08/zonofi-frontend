import { Text, Pressable, View, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import _ from 'lodash';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export default (props) => {
  const { goBack } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { h1 } = fontSize;

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Pressable onPress={goBack}>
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
          Add member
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
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },
  marginLeftStyles: {
    marginLeft: -10,
  },
});
