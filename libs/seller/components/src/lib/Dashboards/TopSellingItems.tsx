import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const TopSellingItems = () => {
  const { theme } = useContext(ThemeContext);
  const Header = () => {
    return (
      <View>
        <Text style={{ ...theme.fontConfig.segoeUIBold, fontSize: 14 }}>
          {' '}
          Header Text
        </Text>
        <View
          style={[
            styles.headerRightSection,
          ]}
        >
          <Text style={{ ...theme.fontConfig.segoeUIBold, fontSize: 14, color: theme.text.primary}}>This Month</Text>{' '}
        </View>
      </View>
    );
  };

  const Table = () => {
   return  <Text> This is table</Text>
  }
  return (
    <View style={[styles.container]}>
      <Header />
      <Table />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  headerRightSection: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
});
