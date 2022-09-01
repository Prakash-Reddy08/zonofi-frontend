import React from 'react';
import { TouchableOpacity, View, StatusBar, StyleSheet } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import IconButton from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import ThreadsSearch from '../../../Features/Threads/ThreadSearch/index';
import CustomAvatar from '../../../Common/Components/CustomAvatar';
import { imageTitle } from '../../../Common/Utils/image';
import { useLinkTo } from '@react-navigation/native';
const ThreadsHeader = (props) => {
  const navigation = useNavigation();
  const { user } = props;
  let userName = user ?? 'Unknown';
  const theme = useTheme();
  const { colors } = theme;
  const linkTo = useLinkTo();
  const handleSearchThread = () => {
    navigation.navigate('ThreadSearchAllLayout', { screen: '' });
  };

  const { goBack = () => {} } = props;

  return (
    <View>
      <StatusBar backgroundColor="#020203" barStyle="#020203" />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <TouchableOpacity onPress={goBack}>
          <IconButton
            name="chevron-back"
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </TouchableOpacity>
        <Appbar.Content
          title="Threads"
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            { color: colors.textColor1, position: 'relative', right: '6%' },
          ]}
        />
        <View style={[styles.searchIconView]}>
          <Icon
            name="search"
            color={colors.textColor1}
            size={24}
            iconStyle={{ alignItems: 'center', justifyContent: 'center' }}
            onPress={handleSearchThread}
          />
        </View>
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
export default ThreadsHeader;
