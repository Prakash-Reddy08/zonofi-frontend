import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import {StyleSheet} from 'react-native';

export const ChannelTitle = (props: any) => {
  const theme = useTheme();
  const { title, isOpen, forward, unreadCountTotal } = props;
  return (
    <View style={styles.titleView}>
      {!forward ? (
        <View style={styles.unreadCountMainView}>
          <Text
            style={[
              theme.fonts.light,
              theme.fonts.medium,
              styles.titleTextStyle,
            
              { color: theme.colors.primary },
            ]}
          >
            {title}
          </Text>
          {unreadCountTotal > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                
                  theme.fonts.regular,
                  theme.fonts.medium,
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
              theme.fonts.medium,
              styles.titleTextStyle,
              { color: theme.colors.primary, fontSize: 14 },
            ]}
          >
            {title}
          </Text>
          {unreadCountTotal > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  theme.fonts.regular,
                  theme.fonts.thin,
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

const styles = StyleSheet.create({
  titleView: {
    // marginTop: '20',
    // marginLeft: '22',
    // marginRight: '18',
    flexDirection: 'row',
    alignItems: 'center',
    // marginBottom: '10',
    // marginHorizontal: '15',
    paddingVertical: 15,
    justifyContent: 'space-between',
  },
  titleTextStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerLine: {
    marginLeft: 8,
    height: 2,
    // marginTop: '5',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  unreadmsgCountView: {
    width: 21,
    height: 21,
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: 10,
    marginTop: 1,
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

