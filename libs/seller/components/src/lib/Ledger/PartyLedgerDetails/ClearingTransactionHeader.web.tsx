import React from 'react';
import { View, Pressable, Text, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';

// removed seller store

// import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-store';

export default (props) => {
  const {
    linkedWorkSpaceData,
    setIsShowTransaction,
    setClearingTransactionData,
    customerName,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  // const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  return (
    <View>
      <View
        style={{
          backgroundColor: '#21222b',
          height: 70,
          flexDirection: 'row',
          alignItems: 'center',
          borderLeftWidth: 1,
          borderLeftColor: '#34353e',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Pressable
            onPress={() => {
              setIsShowTransaction(false);
              setClearingTransactionData([]);
            }}
          >
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.colors.white}
              size={32}
              style={styles.backIconStyle}
            />
          </Pressable>
          {/* <CustomAvatar
            style={[styles.imageStyle]}
            userName={selectedPrincipal?.customerName ?? ''}
            source={linkedWorkSpaceData?.profilePic}
            title={imageTitle(
              (selectedPrincipal?.customerName ?? '') ,
              1
            )}
          /> */}
          <Text
            style={[
              theme.fonts.regular,
              theme.fontSize.h4,
              styles.marginLeftStyles,
              { color: theme.colors.white },
            ]}
          >
            {/* {selectedPrincipal?.customerName ?? ''} */}
          </Text>
        </View>
        {/* <Appbar.Content
          title={linkedWorkSpaceData?.spaceName}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h4,
            styles.marginLeftStyles,
            {color: theme.colors.white},
          ]}
        /> */}
        <TouchableOpacity
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: '#34353e',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            top: 15,
            right: 15,
          }}
          onPress={() => {
            setIsShowTransaction(false);
            setClearingTransactionData([]);
          }}
        >
          <Icon type="ionicon" name="ios-close" size={24} color="#9295a5" />
        </TouchableOpacity>
      </View>
      <View
        style={{
          backgroundColor: '#21222b',
          height: 55,
          flexDirection: 'row',
          alignItems: 'center',
          borderLeftWidth: 1,
          borderLeftColor: '#34353e',
          justifyContent: 'space-between',
          paddingLeft: 20,
        }}
      >
        <View>
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: colors.white, lineHeight: 26 },
            ]}
          >
            Transaction Details
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '6rem',
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '20rem',
    marginLeft: '5rem',
  },
  marginLeftStyles: {
    marginLeft: '10rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
  },
});
