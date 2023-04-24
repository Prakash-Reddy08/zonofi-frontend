import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { connect } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

import Header from './header';
import TeamDetails from './TeamDetails';

// removed seller store

// import { userOperations, invitesOperations } from '@zonofi/seller-store';
import { AlertMessage } from '../AlertMessage';

// interface InviteTeamProps {
//   sendTeamInvite: (arg1) => void;
//   workspaceId: string;
// }

const AddTeamInviteContainer = (props) => {
  const navigation = useNavigation();
  // const { sendTeamInvite, workspaceId } = props;
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const onSend = async () => {
    setIsLoading(true);
    // let {phone} = data;
    console.log('onSend', data);
    let nameCount = 0;
    let numberCount = 0;
    // let newData = [{...data[0], phone: `091${data[0].phone}`}];
    let newData = [];

    data.forEach((i) => {
      if (i.name.length < 4) {
        nameCount++;
      }
      if (i.phone.length != 10) {
        numberCount++;
      }
      newData.push({
        phone: `091${i.phone}`,
        inviteDetails: i.inviteDetails,
        name: i.name,
      });
    });

    // if (nameCount === 0 && numberCount === 0) {
    //   console.log('newData', newData);
    //   const teamInviteObj = {
    //     senderWorkspaceId: workspaceId,
    //     invites: newData,
    //   };
    //   const response: any = await sendTeamInvite({ teamInviteObj });
    //   setIsLoading(false);
    //   if (response?.status === 200) {
    //     navigation.goBack();
    //   }
    // } else if (nameCount > 0) {
    //   setIsLoading(false);
    //   AlertMessage('INVALID NAME', 'Please enter a valid name');
    // } else if (numberCount > 0) {
    //   setIsLoading(false);
    //   AlertMessage('INVALID PHONE', 'Please enter a valid mobile number');
    // }
  };

  const teamDetailsProps = {
    data,
    setData,
    isLoading,
    onSend,
  };
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <Header goBack={() => navigation.goBack()} />
      <TeamDetails {...teamDetailsProps} />
    </LinearGradient>
  );
};

const mapStateToProps = () => {
  // const user = userOperations.getUser();
  // const workspaceId = user?.workspaceId ?? '';
  // return {
  //   workspaceId,
  // };
};

const mapDispatchToProps = {
  // sendTeamInvite: invitesOperations.sendTeamInvitesToServer,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(AddTeamInviteContainer);
