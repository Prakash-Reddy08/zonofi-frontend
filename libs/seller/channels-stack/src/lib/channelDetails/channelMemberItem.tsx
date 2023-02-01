import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { imageTitle, isWeb } from '@zonofi/shared';
import { CustomAvatar } from '@zonofi/seller-chats-stack';

export interface ChannelMemberItemProps {
  item: any;
  onClickActions: any;
  userRole: string;
  isMemberNotPresent?: boolean;
  userId: string;
  renderWebActions?: any;
}

const ChannelMemberItem: React.FC<ChannelMemberItemProps> = ({
  item,
  onClickActions,
  userRole,
  isMemberNotPresent,
  userId,
  renderWebActions,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const name = item?.user?.firstName ?? 'unknown';
  const mobile = item?.user?.mobile;
  const role = item?.role;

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
        disabled={!isMemberNotPresent ? false : true}
      >
        <View style={styles.mainView}>
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={name}
            title={imageTitle(name)}
          />
          <View style={styles.subMainView}>
            <View style={styles.childView}>
              <Text
                style={[fonts.medium, fontSize.p2, { color: colors.white }]}
              >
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
          item?.user?.id !== userId &&
          userRole === 'admin' && (
            <Icon
              type="material-community"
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

const styles = StyleSheet.create({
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
    marginVertical: 10,
    marginRight: -10,
  },
  imageStyle: {
    width: 51,
    height: 52,
    borderRadius: 26,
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
    padding: 2,
    paddingHorizontal: 4,
    borderRadius: 4,
    marginLeft: 8,
    alignSelf: 'center',
  },
  mobileNumber: { color: '#9295a5' },
  childView: {
    flexDirection: 'row',
  },
});

export default ChannelMemberItem;
