import React, { useEffect, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import _differenceBy from 'lodash/differenceBy';

// removed seller store

// import {
//   channelsOperations,
//   invitesOperations,
//   userOperations,
//   threadOperations,
// } from '@zonofi/seller-store';
import Header from './header';
import MembersList from './MembersList';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import { useLinkTo } from '@react-navigation/native';

const AddMember = (props) => {
  const {
    // addMembersList,
    // addChannelMembers,
    // getMembers,
    // user,
    onClose,
    // addThreadMembers,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const [selectMember, setSelectMember] = useState(new Map());
  const [searchMember, setSearchMember] = useState('');
  const linkTo = useLinkTo();

  // useEffect(() => {
  //   getMembers({
  //     workspaceId: user.workspaceId,
  //     params: { includeAllCustomers: true },
  //   });
  // }, []);
  // useEffect(() => {
  //   getMembers({
  //     workspaceId: user.workspaceId,
  //     params: {
  //       includeAllCustomers: true,
  //       searchKey: searchMember,
  //     },
  //   });
  // }, [searchMember]);

  const itemClicked = (item) => {
    const selectedMember = new Map(selectMember);
    let obj = {
      addedUser: item.id,
      role: 'member',
    };
    if (selectedMember.get(`${item.id}`)) {
      selectedMember.delete(`${item.id}`);
    } else {
      selectedMember.set(`${item.id}`, obj);
    }
    setSelectMember(selectedMember);
  };

  // const onSelect = async () => {
  //   let channelMembers = Array.from(selectMember.values());
  //   let threadObj: any = {
  //     //@ts-ignore
  //     ...threadOperations.getThreadsById(props.route?.params?.threadChannelID),
  //   };

  //   let workspaceId = userOperations.getUser()?.workspaceId;
  //   let channelObj = {
  //     channelId: props.route?.params?.threadChannelID,
  //     channelMembers,
  //     channelType: threadObj.channelType,
  //     workspaceId,
  //     channelSubType: threadObj.channelSubType,
  //   };
  //   addThreadMembers({ channelObj, linkTo });

  //   if (isWeb()) {
  //     onClose(false);
  //   } else {
  //     props.navigation.goBack();
  //   }
  // };

  // const handleSearch = () => {
  //   getMembers({
  //     workspaceId: user.workspaceId,
  //     params: {
  //       includeAllCustomers: true,
  //       searchKey: searchMember,
  //     },
  //   });
  // };
  const handleReset = () => {
    setSearchMember('');
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        goBack={() => {
          if (isWeb()) {
            onClose(false);
          } else {
            props.navigation.goBack();
          }
        }}
      />

      <View style={styles.searchMember}>
        <TextInput
          style={[fonts.regular, styles.SearchAddMemberThreadXiconHead]}
          placeholder={'Search Member'}
          placeholderTextColor="#9295a5"
          onChangeText={setSearchMember}
          value={searchMember}
        />
        <Text style={styles.xIconHolder} onPress={handleReset}>
          x
        </Text>
        {/* handleSearch method will be there */}
        <TouchableOpacity style={styles.searchIconView} onPress={() => {}}>
          <Text style={styles.searchTextHolder}>Search</Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          marginVertical: 12,
        }}
      >
        <Text
          style={[
            fonts.semiBold,
            fontSize.p0,
            {
              color: '#9295a5',
              letterSpacing: 1.3,
              alignItems: 'center',
              lineHeight: 14,
              marginLeft: '4%',
            },
          ]}
        >
          {/* {addMembersList.length ?? 0} TEAM MEMBERS */}
        </Text>
        <View style={styles.divider} />
      </View>
      {/* {addMembersList?.length ? (
        <FlatList
          data={addMembersList}
          renderItem={(item) => {
            return (
              <MembersList
                item={item.item}
                selectMember={selectMember || []}
                itemClicked={itemClicked}
              />
            );
          }}
          ListFooterComponent={() => <View style={{ height: 100 }} />}
        />
      ) : (
        <View style={styles.noMemberView}>
          <Text style={[styles.noMemberText, fonts.regular]}>
            There are no members to add
          </Text>
        </View>
      )} */}
      {selectMember?.size ? (
        <View
          style={{
            height: 100,
          }}
        >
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
                // onSelect();
                AnalyticsService.logEvent({
                  category: 'Channel',
                  action: 'channel_addmember_clicked',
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
                Add {selectMember.size} Members to Thread
              </Text>
            </Button>
          </LinearGradient>
        </View>
      ) : null}
    </View>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },

  searchMember: {
    // borderColor: 'red',
    // borderWidth: 1,
    padding: 15,
    flexDirection: 'row',
    margin: 'auto',
    justifyContent: 'center',
    width: '80%',
    marginLeft: !isWeb() && '13%',
  },
  SearchAddMemberThreadXiconHead: {
    color: 'white',
    padding: 15,
    width: '90%',
    height: 45,
    borderRadius: 6,
    right: 5,
    borderColor: 'rgb(52, 53, 62)',
    borderWidth: 2,
  },
  searchIconView: {
    backgroundColor: 'transparent',
    position: 'relative',
    top: 12,
    left: 3,
  },
  searchTextHolder: {
    color: '#9295a5',
    fontSize: 16,
  },
  xIconHolder: {
    color: '#9295a5',
    fontSize: 19,
    position: 'relative',
    top: 10,
    right: 30,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#292933',
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noMemberView: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  noMemberText: { color: 'white', textAlign: 'center' },
});

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.threadChannelID ?? '';
  // let teamMembersAndAllCustomers =
  //   invitesOperations.getAllTeamMembersAndCustomers();
  // //@ts-ignore
  // let channelMembers = channelsOperations.getChannelById(id);
  // let user = userOperations.getUser();
  // let members = channelMembers?.members?.map((member: any) => {
  //   return member.user;
  // });

  // let addMembersList = _differenceBy(teamMembersAndAllCustomers, members, 'id');

  // return {
  //   addMembersList,
  //   user,
  // };
};

const mapDispatchToProps = {
  // getMembers: invitesOperations.getTeamMembersAndAllCustomersFromServer,
  // addChannelMembers: channelsOperations.addChannelMembers,
  // addThreadMembers: threadOperations.addThreadMembers,
};

export default connect(mapStateToProps, mapDispatchToProps)(AddMember);
