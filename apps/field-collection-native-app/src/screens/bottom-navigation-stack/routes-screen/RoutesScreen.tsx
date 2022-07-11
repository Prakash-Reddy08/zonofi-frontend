import {
  BottomNavigationStackNavProps,
  HomeStackNavProps,
} from '../../../navigation';
import React from 'react';
import { StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '@zonofi/field-collection-design-system';
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { RouteList } from '@zonofi/field-collection-collection-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';
import { Searchbar } from 'react-native-paper';

export const RoutesScreen: React.FC<
  BottomNavigationStackNavProps<'RoutesScreen'>
> = ({ navigation }) => {
  const navigateToCollectionScreen = () => {
    setTimeout(() => {
      navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
        screen: FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN,
      });
    }, 200);
  };
  const [searchQuery, setSearchQuery] = React.useState('');

  const onChangeSearch = (query: React.SetStateAction<string>) => setSearchQuery(query);
  return (
    <LinearGradient
      colors={Object.values(colors.backgroundLinearGradient)}
      style={styles.container}
    >
      <Searchbar
        placeholder="Search routes"
        onChangeText={onChangeSearch}
        value={searchQuery}
        style={styles.searchStyle}
        iconColor='#ffffff'
        theme={{colors: {placeholder: '#ffffff',text:'#ffffff',primary:'#ffffff' }}}
      />
      <RouteList onPress={navigateToCollectionScreen} query={searchQuery}/>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', paddingHorizontal: wp(3) },
  addressText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 14,
    marginVertical: hp(2),
  },
  searchStyle:{
    backgroundColor:colors.charlestonGrey.color,
    paddingVertical:hp(1),
    borderRadius:10,
    marginBottom:hp(1)
  }
});
