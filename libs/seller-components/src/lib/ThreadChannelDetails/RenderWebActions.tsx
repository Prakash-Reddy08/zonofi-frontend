import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
//todo
import Popup from 'reactjs-popup';
//todo
import { MaterialCommunityIcons } from '@expo/vector-icons';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

const RenderWebAction = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const { item, makeAdmin, removeMember, onClickActions, role, user } = props;
  console.log('RenderWebAction', item, user, role);
  const renderActions = (title, actionType) => {
    return (
      <TouchableOpacity
        onPress={() => {
          onHandleMsgType(actionType);
        }}
        style={{
          flexDirection: 'row',
          paddingVertical: 10,
          alignItems: 'center',
        }}
      >
        {/* {actionType === 'remove' && (
          <Icon type='material'
            name="person-remove-alt-1"
            size={24}
            style={styles.editIcon}
          />
        )} */}
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            {
              //@ts-ignore
              color: actionType === 'delete' ? '#e85b49' : colors.white,
              paddingLeft: 8,
              alignItems: 'center',
            },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

  const onHandleMsgType = (type) => {
    switch (type) {
      case 'admin':
        makeAdmin();
        break;
      case 'remove':
        removeMember();
        break;
      default:
        break;
    }
  };

  return (
    <>
      {item?.user?.id !== user?.id && role === 'admin' && (
        //@ts-ignore
        <TouchableOpacity onMouseEnter={onClickActions}>
          <Popup
            trigger={
              <View>
                <Icon
                  type="material-community"
                  name="dots-vertical"
                  size={30}
                  color="#a1a3b4"
                />
              </View>
            }
            position={'left center'}
            on={['hover', 'focus']}
            closeOnDocumentClick
          >
            <View style={styles.popOverView}>
              <Text style={[styles.popOverTitle, fonts.regular, fontSize.p10]}>
                MORE OPTIONS
              </Text>
              {item?.role !== 'admin' &&
                renderActions('Promote As Admin', 'admin')}
              {renderActions('Remove Member', 'remove')}
            </View>
          </Popup>
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = EStyleSheet.create({
  popOverView: {
    backgroundColor: '#34353e',
    // marginRight: 40,
    paddingLeft: 15,
    paddingVertical: 10,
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
    color: '#e85b49',
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 15,
  },
});

export default RenderWebAction;
