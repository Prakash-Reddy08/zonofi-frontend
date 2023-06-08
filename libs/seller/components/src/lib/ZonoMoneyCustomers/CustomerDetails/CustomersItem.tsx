import React, { useContext } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import CustomAvatar from '../../CustomAvatar';
import { Avatar } from '@zonofi/shared';
import { ThemeContext } from '@zonofi/shared';

const CustomersItem = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const theme1 = useTheme();
  //@ts-ignore
  const { fontSize } = theme1;
  const { customerObj, selectedId, onCustomerPress } = props;

  const renderCustomerName = () => {
    return (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[styles.nameStyle, { color: theme.text.primary }]}
      >
        {customerObj?.companyName ?? 'Unknown'}
      </Text>
    );
  };

  const imageChar = (name) => {
    return name?.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };

  return (
    <TouchableOpacity
      style={[
        styles.customerStyle,
        {
          backgroundColor:
            customerObj?.id === selectedId ? theme.table.secondRow : '',
        },
      ]}
      onPress={() => {
        if (customerObj?.id) {
          onCustomerPress(customerObj?.id);
        }
        if (customerObj?.inviteId) {
          onCustomerPress(customerObj?.inviteId);
        }
      }}
    >
      <View style={[styles.customerAvtarStyles]}>
        {/* <CustomAvatar
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            marginLeft: 10,
            marginRight: 15,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          userName={customerObj?.companyName ?? 'Unknown'}
          source={}
          title={imageChar(customerObj?.companyName)}
        /> */}
        <Avatar
          profileUrl={customerObj?.profilePic}
          title={customerObj?.companyName ?? 'NA'}
          cfa={true}
          size={40}
        />
      </View>
      {customerObj && (
        <View
          //@ts-ignore
          numberOfLines={1}
          ellipsizeMode="tail"
          style={styles.mainContainerView}
        >
          <View
            style={{
              paddingTop: 2,
              flexDirection: 'row',
            }}
          >
            {renderCustomerName()}
          </View>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={styles.addressStyle}
          >
            {customerObj?.cityName ?? '-'}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  customerStyle: {
    height: '100%',
    width: '96%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginLeft: 8,
  },
  mainContainerView: {
    display: 'flex',
    width: '78%',
    flexDirection: 'column',
    justifyContent: 'center',
    marginLeft: 8,
  },
  customerAvtarStyles: {
    width: '18%',
    marginLeft: '3%',
  },
  nameStyle: {
    fontSize: '16rem',
    fontFamily: 'Fira Sans',
    fontWeight: 500,
  },
  addressStyle: {
    fontSize: '12rem',
    fontFamily: 'Fira Sans',
    color: '#9295A5',
  },
});

export default CustomersItem;
