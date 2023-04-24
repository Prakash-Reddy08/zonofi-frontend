import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useLinkTo } from '@react-navigation/native';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme, Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import Header from './header';

// removed seller store

// import {
//   linkedWorkspacesOperations,
//   userOperations,
//   groupOperations,
// } from '@zonofi/seller-store';
import CustomerGroupItem from './CustomerGroupItem';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';

const CreateChannel = (props) => {
  // const navigation = useNavigation();
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
  // const {
  //   linkedWorkspaces,
  //   workspaceId,
  //   onNext,
  //   customerGroupData,
  //   getChildCustomerGroups,
  //   getCustomerGroups,
  // } = props;
  const {onNext} = props
  const { colors, fonts, fontSize } = theme;
  const [showList, setShowList] = useState(false);
  const [id, setId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onselectGroupId, setOnSelectGroupId] = useState('');
  const [oldHeader, setOldHeader] = useState(new Map());

  // useEffect(() => {
  //   getCustomerGroups({ workspaceId: workspaceId });
  // }, []);

  // const onSelectSubGroup = (groupId) => {
  //   getChildCustomerGroups({
  //     workspaceId,
  //     parentGroupId: groupId,
  //   });
  // };

  // let buttonText = header.get(`${onselectGroupId}`);

  return (
    <View style={{ flex: 1 }}>
      {/* {!isWeb() ? (
        <Header goBack={() => props.navigation.goBack()} />
      ) : (
        <View style={{ alignSelf: 'center', marginTop: 25 }}>
          <Text style={[fonts.regular, fontSize.h1, { color: colors.white }]}>
            Create new channel
          </Text>
        </View>
      )} */}
      {/* <ScrollView
        style={styles.container}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.innerContainer}>
          <Icon
            type="font-awesome5"
            name="broadcast-tower"
            style={styles.iconStyle}
          />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: '#dee6e9', textAlign: 'center' },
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
            { color: '#dee6e9', textAlign: 'center' },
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
              { color: colors.white, alignItems: 'center' },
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
                { color: colors.white, justifyContent: 'center' },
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
              {
                //@ts-ignore
                customerGroupData.map((group, index) => {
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
                })
              }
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
              let name =
                id !== workspaceId
                  ? buttonText[buttonText?.length - 1].name
                  : 'My Channels';
              if (!isWeb()) {
                if (id !== '') {
                  linkTo(`/admin/addchannel?id=${id}&name=${name}`);
                }
              } else {
                onNext(id, name);
              }
              AnalyticsService.logEvent({
                category: 'Channel',
                action: 'channel_created',
              });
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
              if (!isWeb()) {
                if (id !== '') {
                  linkTo(`/admin/addchannel?id=${id}`);
                }
              } else {
                onNext(id);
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
      )} */}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '30rem',
    flex: 1,
    marginBottom: '90rem',
  },
  innerContainer: {
    alignSelf: 'center',
    width: '75%',
    marginVertical: '40rem',
  },
  iconStyle: {
    color: '#fff',
    fontSize: '50rem',
    alignSelf: 'center',
    marginBottom: '25rem',
  },
  textStyle: {
    padding: '10rem',
  },
  rectangleContainer1: {
    borderWidth: '1.5rem',
    borderColor: '#34353e',
    height: '65rem',
    borderRadius: '6rem',
    paddingHorizontal: '11rem',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: '10rem',
  },
  rectangleContainer2: {
    borderWidth: '1.5rem',
    borderColor: '#34353e',
    minHeight: '65rem',
    // maxHeight: '250rem',
    borderRadius: '6rem',
    paddingHorizontal: '11rem',
    justifyContent: 'center',
    marginVertical: '10rem',
  },
  radioIconStyle: {
    height: '36rem',
    width: '36rem',
    borderRadius: '18rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  marginLeftStyle: { marginLeft: -60 },
  ionIconStyle: {
    color: '#fff',
    fontSize: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleIconStyle: {
    color: '#9395a4',
    fontSize: '35rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    borderRadius: '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: '10rem',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    // alignSelf: 'center',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});

const mapStateToProps = () => {
  // let user = userOperations.getUser();
  // return {
  //   workspaceId: user?.workspaceId,
  //   //@ts-ignore
  //   linkedWorkspaces: linkedWorkspacesOperations.getAllLinkedWorkspaces(),
  //   customerGroupData: groupOperations.getCustomerGroupItems(),
  // };
};

export default connect(mapStateToProps, {
  // getCustomerGroups: groupOperations.getCustomerGroups,
  // getChildCustomerGroups: groupOperations.getChildCustomerGroups,
})(CreateChannel);
