import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from '@zonofi/shared';

interface HeaderProps {}
export const Header: React.FC<HeaderProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <View>
        <Text
          style={[
            styles.heading,
            {
              color: theme.text.primary,
            },
          ]}
        >
          All Reports
        </Text>
      </View>
      <View>
        {/* <TouchableOpacity style={styles.searchButton}>
          <SearchIcon />
        </TouchableOpacity> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
    paddingHorizontal: '2%',
  },
  heading: {
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    fontSize: 18,
    color: '#FFFFFF',
    lineHeight: 15,
  },
  searchButton: {
    backgroundColor: '#34353E',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
