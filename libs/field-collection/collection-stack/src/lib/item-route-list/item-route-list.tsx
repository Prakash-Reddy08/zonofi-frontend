import { fontConfig } from '@zonofi/zono-money-design-system';
import { colors, ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Icon from 'react-native-easy-icon';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemRouteListProps {
  address: string;
  id: string;
  selectedId: string;
  onPress: () => void;
  isLoading: boolean;
}

export const ItemRouteList: React.FC<ItemRouteListProps> = ({
  selectedId,
  address,
  id,
  onPress,
  isLoading,
}) => {
  const isSelected = (id: string) => {
    return id === selectedId;
  };

  const ref = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      ref.current?.show();
    }, 500);
  }, [isLoading]);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.flexRow}>
        <View style={styles.flexRowCenter}>
          <View style={styles.icon}>
            <Icon
              name="location"
              size={24}
              type="evilicon"
              color={
                isSelected(id)
                  ? colors.mediumAquamarine.color
                  : colors.white.color
              }
            />
          </View>
          <ShimmerText
            text={address}
            textStyle={isSelected(id) ? styles.highlightedText : styles.text}
            numberOfLines={1}
            ellipsizeMode="tail"
            ref={ref}
          />
        </View>
      </View>

      {isSelected(id) && (
        <Icon
          name="checkcircle"
          type="antdesign"
          color={colors.mediumAquamarine.color}
          size={24}
        />
      )}
    </TouchableOpacity>
  );
};

export default ItemRouteList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(4),
    borderRadius: 10,
    marginVertical: hp(0.7),
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexRow: {
    flexDirection: 'row',
  },
  flexRowCenter: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  highlightedText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.mediumAquamarine.color,
    fontSize: 16,
    marginLeft: wp(2.2),
  },
  text: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 16,
    marginLeft: wp(2.2),
  },
  icon: {
    height: hp(5),
    width: hp(5),
    backgroundColor: colors.darkJungleBlack.color,
    borderRadius: hp(5) / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
