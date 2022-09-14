import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
//todo
import { Ionicons, Feather } from '@expo/vector-icons';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-helpers';

const WorkspaceTitle = (props) => {
  const theme = useTheme();
  const { title, isOpen, forward, unreadCountTotal } = props;
  //@ts-ignore
  let fontSize = isWeb() ? theme.fontSize.p0 : theme.fontSize.p1;
  // let showAddChannel = type === 'User' && roleType === 'admin' ? true : false;
  return (
    <View style={styles.titleView}>
      {!forward ? (
        <View style={styles.unreadCountMainView}>
          <Text
            style={[
              //@ts-ignore
              theme.fonts.semiBold,
              fontSize,
              styles.titleTextStyle,
              //@ts-ignore
              { color: theme.colors.white },
            ]}
          >
            {title}
          </Text>
          {unreadCountTotal > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  //@ts-ignore
                  theme.fonts.bold,
                  //@ts-ignore
                  theme.fontSize.p0,
                  styles.unreadmsgCountText,
                ]}
              >
                {unreadCountTotal}
              </Text>
            </View>
          )}
        </View>
      ) : (
        <>
          <Text
            style={[
              //@ts-ignore
              theme.fonts.semiBold,
              styles.titleTextStyle,
              //@ts-ignore
              { color: theme.colors.white, fontSize: 14 },
            ]}
          >
            {title}
          </Text>
          {unreadCountTotal > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  //@ts-ignore
                  theme.fonts.bold,
                  //@ts-ignore
                  theme.fontSize.p0,
                  styles.unreadmsgCountText,
                ]}
              >
                {unreadCountTotal}
              </Text>
            </View>
          )}
        </>
      )}
      {isOpen ? (
        <Icon
          type="feather"
          name="minus"
          size={28}
          color="#9295a5"
          style={{ marginRight: 8 }}
        />
      ) : (
        <Icon
          type="ionicon"
          name="add-outline"
          size={30}
          color="#fff"
          style={{ marginRight: 5 }}
        />
      )}

      {/* <View
        style={[
          styles.dividerLine,
          {
            backgroundColor: '#34353e',
            flex:1
          },
        ]}
      /> */}
      {/* {showAddChannel && (
        <TouchableOpacity
          onPress={() => linkTo('/admin/addchannel')}
          style={{
            height: 25,
            backgroundColor: theme.colors.buttonColor,
            width: 50,
            borderRadius: 6,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: theme.colors.white,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            Add
          </Text>
        </TouchableOpacity>
      )} */}
    </View>
  );
};

const styles = EStyleSheet.create({
  titleView: {
    // marginTop: '20rem',
    // marginLeft: '22rem',
    // marginRight: '18rem',
    flexDirection: 'row',
    alignItems: 'center',
    // marginBottom: '10rem',
    // marginHorizontal: '15rem',
    paddingVertical: '15rem',
    justifyContent: 'space-between',
  },
  titleTextStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerLine: {
    marginLeft: '8rem',
    height: '2rem',
    // marginTop: '5rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  unreadmsgCountView: {
    width: '21rem',
    height: '21rem',
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    alignSelf: 'center',
    marginLeft: '10rem',
    marginTop: isWeb() ? '-3rem' : '1rem',
  },
  unreadmsgCountText: {
    color: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: -2,
    marginTop: -1,
  },
  unreadCountMainView: {
    flexDirection: 'row',
  },
});

export default WorkspaceTitle;
