import React, { useState } from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import _differenceBy from 'lodash/differenceBy';

const AddMember = (props) => {
  // const {
  //   addMembersList,
  //   addChannelMembers,
  //   getTeamInvite,
  //   workspaceData,
  //   onClose,
  // } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const [selectMember, setSelectMember] = useState(new Map());

  // useEffect(() => {
  //   getTeamInvite({ workspaceId: workspaceData.id });
  // }, []);

  const itemClicked = (item) => {
    const selectedMember = new Map(selectMember);
    let obj = {
      addedUser: item.userId,
      role: 'member',
    };
    if (selectedMember.get(`${item.userId}`)) {
      selectedMember.delete(`${item.userId}`);
    } else {
      selectedMember.set(`${item.userId}`, obj);
    }
    setSelectMember(selectedMember);
  };

  // const onSelect = () => {
  //   let channelMembers = Array.from(selectMember.values());
  //   let channelObj = {
  //     channelId: props.route?.params?.channelID,
  //     channelMembers,
  //   };
  //   addChannelMembers({ channelObj });
  //   if (isWeb()) {
  //     onClose(false);
  //   } else {
  //     props.navigation.goBack();
  //   }
  // };

  return (
    <View style={{ flex: 1 }}>
      {/* <Header
        goBack={() => {
          if (isWeb()) {
            onClose(false);
          } else {
            props.navigation.goBack();
          }
        }}
      />
      {addMembersList?.length ? (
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
        <View
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text
            style={[
              fonts.regular,
              { color: colors.white, textAlign: 'center' },
            ]}
          >
            There are no members to add
          </Text>
        </View>
      )}
      {selectMember?.size ? (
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
              onSelect();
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
              Add Members
            </Text>
          </Button>
        </LinearGradient>
      ) : null} */}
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
    // alignSelf: 'center',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});

export default AddMember;
