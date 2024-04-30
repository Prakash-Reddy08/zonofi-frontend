import React, { useState, useEffect, useContext } from 'react';
import {
  getCustomerGroupItems,
  getWorkspaceId,
  useLazyGetChildCustomerGroupsQuery,
  useLazyGetCustomerGroupsQuery,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/shared';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import { HeaderCreateChannel } from '.';
import CustomerGroupItem from './customerGroupItem';
import { isWeb, ThemeContext } from '@zonofi/shared';

export const CreateChannelMain = (props) => {
  const { navigation } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const oldTheme = useTheme() as any;
  // const navigation = useNavigation();
  const { colors, fonts, fontSize } = oldTheme;
  const [showList, setShowList] = useState(false);
  const [id, setId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onselectGroupId, setOnSelectGroupId] = useState('');
  const [oldHeader, setOldHeader] = useState(new Map());
  const [fetchGroups, fetchGroupsResponse] = useLazyGetCustomerGroupsQuery();
  const [fetchChildGroups] = useLazyGetChildCustomerGroupsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerGroupsData = getCustomerGroupItems();

  useEffect(() => {
    fetchGroups({ workspaceId: workspaceId });
  }, []);

  const onSelectSubGroup = (groupId: string) => {
    fetchChildGroups({
      workspaceId,
      parentGroupId: groupId,
    });
  };

  const buttonText = header.get(`${onselectGroupId}`);

  return (
    <View style={{ flex: 1, backgroundColor: theme.communication.foreground }}>
      {!isWeb() ? (
        <HeaderCreateChannel />
      ) : (
        <View
          style={{ alignSelf: 'center', marginTop: 25, flexDirection: 'row' }}
        >
          <Text
            style={[fonts.regular, fontSize.h1, { color: theme.text.primary }]}
          >
            Create new channel
          </Text>
          <TouchableOpacity
            onPress={() => props.setOpenChannelModal(false)}
            style={{
              position: 'relative',
              backgroundColor: theme.communication.foreground,
              width: 32,
              height: 32,
              left: '42%',
              borderRadius: 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderColor: theme.text.primary,
            }}
          >
            <Text
              style={{
                color: theme.text.primary,
                fontWeight: '500',
                fontSize: 18,
              }}
            >
              X
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        style={styles.container}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.innerContainer}>
          <Icon
            type="font-awesome5"
            name="broadcast-tower"
            style={[{ color: theme.text.primary }, styles.iconStyle]}
          />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: theme.text.primary, textAlign: 'center' },
            ]}
          >
            You can add channels and invite team members to participate in the
            communication.
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            styles.textStyle,
            fontSize.p2,
            { color: theme.text.primary, textAlign: 'center' },
          ]}
        >
          Choose which group you want to add the channel
        </Text>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.rectangleContainer1}
          onPress={() => {
            setId(workspaceId);
          }}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: theme.text.primary, alignItems: 'center' },
            ]}
          >
            My Channels
          </Text>
          <View
            style={[
              styles.radioIconStyle,
              workspaceId === id
                ? { backgroundColor: '#00c17f' }
                : { borderWidth: 1.5, borderColor: '#34353e' },
            ]}
          >
            {workspaceId === id && (
              <Icon
                type="ionicon"
                name="checkmark"
                style={styles.ionIconStyle}
              />
            )}
          </View>
        </TouchableOpacity>
        <View style={styles.rectangleContainer2}>
          <TouchableOpacity
            onPress={() => setShowList(!showList)}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: showList ? 12 : 0,
            }}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p2,
                { color: theme.text.primary, justifyContent: 'center' },
              ]}
            >
              Customer Channels
            </Text>
            <View>
              {showList ? (
                <Icon
                  type="ionicon"
                  name="chevron-up-sharp"
                  style={styles.toggleIconStyle}
                />
              ) : (
                <Icon
                  type="ionicon"
                  name="chevron-down-sharp"
                  style={styles.toggleIconStyle}
                />
              )}
            </View>
          </TouchableOpacity>
          {showList && (
            <View style={{ paddingVertical: 15 }}>
              {customerGroupsData.length > 0 &&
                //@ts-ignore
                customerGroupsData?.map((group, index) => {
                  if (group?.isParent) {
                    return (
                      <CustomerGroupItem
                        item={group}
                        index={index}
                        key={index}
                        id={id}
                        setId={setId}
                        onSelectSubGroup={onSelectSubGroup}
                        onselectGroupId={onselectGroupId}
                        setOnSelectGroupId={setOnSelectGroupId}
                        header={header}
                        oldHeader={oldHeader}
                        setHeader={setHeader}
                        setOldHeader={setOldHeader}
                      />
                    );
                  }
                })}
            </View>
          )}
        </View>
      </ScrollView>

      {id !== '' ? (
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            onPress={() => {
              const name =
                id !== workspaceId
                  ? buttonText[buttonText?.length - 1].name
                  : 'My Channels';

              if (id !== '') {
                //TO-DO
                isWeb()
                  ? navigation(id, name)
                  : navigation.navigate(
                      SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK,
                      {
                        screen: SELLER_NATIVE_APP_ROUTES.ADD_CHANNEL_SCREEN,
                        params: { channelId: id, channelName: name },
                      }
                    );
              }
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              {id !== workspaceId
                ? `Add to ${buttonText[buttonText?.length - 1].name}`
                : 'Add to My Channels'}
            </Text>
          </Button>
        </LinearGradient>
      ) : (
        <View style={styles.linearGradient}>
          <Button
            uppercase={false}
            disabled
            style={[styles.loginButton, { backgroundColor: 'grey' }]}
            onPress={() => {
              if (id !== '') {
                //TO-DO
                isWeb()
                  ? navigation(id)
                  : navigation(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
                      screen: SELLER_NATIVE_APP_ROUTES.ADD_CHANNEL_SCREEN,
                      params: { channelId: id },
                    });
              }
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Continue
            </Text>
          </Button>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    flex: 1,
    marginBottom: 90,
  },
  innerContainer: {
    alignSelf: 'center',
    width: '75%',
    marginVertical: 40,
  },
  iconStyle: {
    fontSize: 50,
    alignSelf: 'center',
    marginBottom: 25,
  },
  textStyle: {
    padding: 10,
  },
  rectangleContainer1: {
    borderWidth: 1.5,
    borderColor: '#34353e',
    height: 65,
    borderRadius: 6,
    paddingHorizontal: 11,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  rectangleContainer2: {
    borderWidth: 1.5,
    borderColor: '#34353e',
    minHeight: 65,
    // maxHeight: '250rem',
    borderRadius: 6,
    paddingHorizontal: 11,
    justifyContent: 'center',
    marginVertical: 10,
  },
  radioIconStyle: {
    height: 36,
    width: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marginLeftStyle: { marginLeft: -60 },
  ionIconStyle: {
    color: '#fff',
    fontSize: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleIconStyle: {
    color: '#9395a4',
    fontSize: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  linearGradient: {
    borderRadius: 5,
    marginTop: 10,
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    marginHorizontal: 30,
    justifyContent: 'center',
    // alignSelf: 'center',
  },
  loginButton: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
});

export default CreateChannelMain;
