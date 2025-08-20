import { View, StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Divider } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface SearchCardProps {
  left: JSX.Element;
  right?: JSX.Element;
  enableDivider?: boolean;
  isKeyboardActive?: boolean;
}

export const SearchCard: React.FC<SearchCardProps> = ({
  left,
  right,
  enableDivider,
  isKeyboardActive,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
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
                ? isHovered
                  ? theme.header.primary
                  : theme.table.card
                : isKeyboardActive
                  ? '#E1F9DC'
                  : isHovered
                    ? '#53799F0D'
                    : 'white',
              borderWidth: 1,
              borderColor: isKeyboardActive ? '#689C4980' : 'transparent',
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
              : theme.filter.divider,
            height: 1,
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
    minWidth: '100%',
    height: '100%',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 6,
    elevation: 2,
  },
  left: {},
  right: {
    // width: wp(30),
  },
});

export default SearchCard;
