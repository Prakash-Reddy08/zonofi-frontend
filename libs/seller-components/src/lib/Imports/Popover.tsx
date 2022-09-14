import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme, TouchableRipple } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';

const Popover = (props) => {
  const { row } = props;
  const linkTo = useLinkTo();
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  const onHandleMsgType = (item, type) => {
    let { id } = item;
    console.log('item', item, type);
    switch (type) {
      case 'log':
        linkTo(`/admin/imports/batchlog?batchId=${id}`);
        break;
      default:
        break;
    }
  };

  const renderItem = (item, text, type) => {
    //@ts-ignore
    let textColor = type === 'delete' ? '#e85b49' : colors.white;
    return (
      <TouchableRipple
        onPress={() => onHandleMsgType(item, type)}
        rippleColor="rgba(0, 0, 0, .32)"
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 8,
          }}
        >
          {type === 'log' && (
            <Icon
              type="entypo"
              name="back-in-time"
              size={18}
              color={textColor}
            />
          )}
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              { color: textColor, paddingLeft: 8 },
            ]}
          >
            {text}
          </Text>
        </View>
      </TouchableRipple>
    );
  };

  return (
    <View>
      <Popup
        trigger={
          <Text
            style={{
              marginLeft: 'auto',
              color: '#9295a5',
              fontSize: 24,
            }}
            onPress={() => {}}
          >
            {' '}
            &#8942;{' '}
          </Text>
        }
        position={['top center', 'bottom right', 'bottom left']}
        on={['hover', 'focus']}
        closeOnDocumentClick
      >
        <View
          style={{
            backgroundColor: '#34353e',
            paddingLeft: 15,
            paddingRight: 15,
            paddingBottom: 15,
            borderRadius: 4,
            width: 188,
          }}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p10,
              {
                color: '#9295a5',
                marginTop: 15,
                marginBottom: 10,
                letterSpacing: 1,
              },
            ]}
          >
            MORE OPTIONS
          </Text>
          <TouchableOpacity>
            {renderItem(row.original, 'View Upload Log', 'log')}
          </TouchableOpacity>
        </View>
      </Popup>
    </View>
  );
};

export default Popover;
