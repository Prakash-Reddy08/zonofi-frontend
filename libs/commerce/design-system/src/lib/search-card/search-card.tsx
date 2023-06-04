import { View, StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Divider } from 'react-native-paper';
import { ThemeContext, colors } from '@zonofi/shared';
/* eslint-disable-next-line */

export interface SearchCardProps {
  left: JSX.Element;
  right?: JSX.Element;
  enableDivider?: boolean;
}

export const SearchCard: React.FC<SearchCardProps> = ({
  left,
  right,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    console.log('hovered');
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
    console.log('hoveredOut');
  };

  return (
    <>
      <div
        onMouseEnter={handlePressIn}
        onMouseLeave={handlePressOut}
        style={{ margin: 5 }}
      >
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme?.enableEdit
                ? isHovered ? theme.header.primary : theme.table.card 
                : isHovered
                ? '#53799F0D'
                : 'white',
            },
          ]}
        >
          <View style={styles.left}>{left}</View>
          <View style={styles.right}>{right && right}</View>
        </View>
      </div>
      {enableDivider && (
        <Divider
          style={{
            backgroundColor: theme?.enableEdit
              ? theme.input.border
              : colors.gray.primary,
            height: 1,
            marginVertical: 10,
            marginHorizontal: 20,
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp(90),
    height: '100%',
    paddingHorizontal: wp(2),
    paddingVertical: hp(2),
    borderRadius: 6,
    elevation: 2,
  },
  left: {},
  right: {
    // width: wp(30),
  },
});

export default SearchCard;
