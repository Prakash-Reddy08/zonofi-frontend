import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import CustomAvatar from '../../Common/Components/CustomAvatar';
import { imageTitle } from '../../Common/Utils/image';
import { isWeb } from '../../Common/Utils/config';

const ChannelMemberItem = (props) => {
  const {
    item,
    onClickActions,
    renderWebActions,
    user,
    userRole,
    isMemberNotPresent,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  let name = item?.user?.firstName ?? 'unknown';
  let mobile = item?.user?.mobile;
  let profilePic = item?.user?.profilePic ?? '';
  let role = item?.role;
  const renderActions = () => {
    if (renderWebActions) {
      return renderWebActions(item);
    }
    return null;
  };

  return (
    !(item?.isRemoved || item?.hasLeft) && (
      <TouchableOpacity
        style={styles.container}
        onPress={() => {
          onClickActions(item);
        }}
        disabled={!isMemberNotPresent ? false : true}>
        <View style={styles.mainView}>
          <CustomAvatar
            style={styles.imageStyle}
            userName={name}
            source={profilePic}
            title={imageTitle(name, 1)}
          />
          <View style={styles.subMainView}>
            <View style={styles.childView}>
              <Text
                style={[fonts.medium, fontSize.p2, { color: colors.white }]}>
                {name}
              </Text>
              {role === 'admin' && (
                <Text style={[fontSize.p10, fonts.semiBold, styles.textStyle]}>
                  ADMIN
                </Text>
              )}
            </View>
            <Text style={[fonts.regular, fontSize.p1, styles.mobileNumber]}>
              +91 {mobile.slice(3)}
            </Text>
          </View>
        </View>
        {isWeb() ? (
          <View>{!isMemberNotPresent ? renderActions() : ''}</View>
        ) : (
          item?.user?.id !== user?.id &&
          userRole === 'admin' && (
            <MaterialCommunityIcons
              name="dots-vertical"
              size={30}
              color="#a1a3b4"
            />
          )
        )}
      </TouchableOpacity>
    )
  );
};

const styles = EStyleSheet.create({
  mainView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subMainView: {
    marginHorizontal: 12,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: '10rem',
    marginRight: '-10rem',
  },
  imageStyle: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 4,
    backgroundColor: '#9295a5',
  },
  textStyle: {
    backgroundColor: '#87e2bd',
    color: '#21222b',
    padding: '2rem',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '8rem',
    alignSelf: 'center',
  },
  mobileNumber: { color: '#9295a5' },
  childView: {
    flexDirection: 'row',
  },
});

export default ChannelMemberItem;
