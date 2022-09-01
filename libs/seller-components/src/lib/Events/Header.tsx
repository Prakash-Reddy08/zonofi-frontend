import React, {useEffect} from 'react';
import {TouchableOpacity, View, StatusBar, StyleSheet} from 'react-native';
import {Appbar, useTheme} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  useNavigation,
  useNavigationState,
  useLinkTo,
} from '@react-navigation/native';
import {useIsDrawerOpen} from '@react-navigation/drawer';

import CustomAvatar from '../../Common/Components/CustomAvatar';
import {imageTitle} from '../../Common/Utils/image';
import {default as NavigationService} from '../../Common/Utils/NavigationService';

const Header = (props) => {
  const navigation = useNavigation() as any;
  const navigationState = useNavigationState((s) => s);
  const theme = useTheme() as any;
  const {type, history} = navigationState;
  const {user, timelineView} = props;
  const userName = user;
  const {colors} = theme;
  let linkTo = useLinkTo();

  const isDrawerOpen = useIsDrawerOpen();

  useEffect(() => {
    const isTab = type === 'tab';
    if (!isTab) return;
    const isHome =
      Array.isArray(history) &&
      (history[history.length - 1] as any).key.includes('Home');
    const screen = isHome ? 'home' : '';
    if (!isDrawerOpen) {
      navigation.navigate('Drawer', {screen});
    }
  }, [isDrawerOpen, history]);

  const isDayView = timelineView === 'day';
  if (!isDayView) return <View style={{height: 50}}></View>;

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header style={{backgroundColor: '#020203'}}>
        <TouchableOpacity
          onPress={() => {
            // I am not sure if this is the correct way
            navigation.navigate('Drawer', {screen: ''});
            navigation.openDrawer();
            // NavigationService.navigate('Channels');
            // linkTo('/channels');
          }}>
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={userName}
            source={''}
            title={imageTitle(userName)}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={userName}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            {color: colors.textColor1},
          ]}
        />
        {/* <View style={[styles.searchIconView]}>
          <Icon
            name='search'
            color={colors.textColor1}
            size={24}
            style={{alignItems: 'center', justifyContent: 'center'}}
          />
        </View> */}
      </Appbar.Header>
    </View>
  );
};

const styles = StyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 15,
    marginRight: -5,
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
});

export default Header;
