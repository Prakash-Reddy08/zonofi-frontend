import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

const RenderOrderActionItems = (props) => {
  const theme = useTheme();
  const { colors, fonts } = theme;

  const renderItem = (title) => {
    return (
      <TouchableOpacity
        onPress={() => {}}
        style={{
          flexDirection: 'row',
          paddingVertical: 6,
          alignItems: 'center',
        }}
      >
        <Text
          style={[
            fonts.regular,
            {
              //@ts-ignore
              color: colors.white,
              paddingLeft: 4,
              alignItems: 'center',
            },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    //@ts-ignore
    <TouchableOpacity onMouseEnter={props.handleSelectedMessages}>
      <Popup
        trigger={
          <View>
            <Icon
              type="material-community"
              name="dots-vertical"
              size={30}
              color="#a1a3b4"
              style={{ paddingRight: 19, marginTop: 14 }}
            />
          </View>
        }
        position={['bottom right', 'bottom left', 'top center']}
        on={['hover', 'focus']}
        closeOnDocumentClick
      >
        <View style={styles.popOverView}>
          <Text style={[styles.popOverTitle, fonts.regular]}>MORE OPTIONS</Text>
          {renderItem('Regenerate Order')}
        </View>
      </Popup>
    </TouchableOpacity>
  );
};
const styles = EStyleSheet.create({
  popOverView: {
    backgroundColor: '#34353e',
    // marginRight: 40,
    paddingLeft: 15,
    paddingVertical: 15,
    borderRadius: 4,
    width: 188,
  },
  popOverTitle: {
    color: '#9295a5',
    letterSpacing: 1,
    marginBottom: 5,
  },
  editIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 8,
  },
});
export default RenderOrderActionItems;
