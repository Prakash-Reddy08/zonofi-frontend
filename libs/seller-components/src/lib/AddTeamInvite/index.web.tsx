import React, { useState } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { connect } from 'react-redux';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Entypo as Icon } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';

import TeamDetails from './TeamDetails';
import { userOperations } from '../../State/Ducks/User';
import { invitesOperations } from '../../State/Ducks/Invites';
import { AlertMessage } from '../../Common/Components/AlertMessage';

interface InviteTeamProps {
  sendTeamInvite: (arg1) => void;
  workspaceId: string;
  onModalClose: any;
}

const AddTeamInviteContainer = (props: InviteTeamProps) => {
  const theme = useTheme() as any;
  const { sendTeamInvite, workspaceId, onModalClose } = props;
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { fonts } = theme;

  const onSend = async () => {
    setIsLoading(true);
    console.log('onSend', data);
    let nameCount = 0;
    let numberCount = 0;
    // let newData = [{...data[0], phone: `091${data[0].phone}`}];
    let newData = [];
    data.forEach((i) => {
      console.log(i.name, i.phone, i.phone.length, i.name.length);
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

    if (nameCount === 0 && numberCount === 0) {
      console.log('newData', newData);
      const teamInviteObj = {
        senderWorkspaceId: workspaceId,
        invites: newData,
      };
      await sendTeamInvite({ teamInviteObj });
      setIsLoading(false);
      onModalClose();
    } else if (nameCount > 0) {
      onModalClose();
      setIsLoading(false);
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (numberCount > 0) {
      onModalClose();
      setIsLoading(false);
      AlertMessage('INVALID PHONE', 'Please enter a valid mobile number');
    }
  };

  const teamDetailsProps = {
    data,
    setData,
    onSend,
    isLoading,
  };

  return (
    <View style={styles.wrapper}>
      <Text style={[fonts.regular, styles.header]}> Add Team </Text>
      <TouchableOpacity style={styles.iconView} onPress={onModalClose}>
        <Icon
          style={{ marginLeft: 'auto' }}
          name="circle-with-cross"
          color={'#34353e'}
          size={30}
        />
      </TouchableOpacity>
      <TeamDetails {...teamDetailsProps} />
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    backgroundColor: '#21222b',
    borderRadius: 22,
  },
  header: {
    color: '#ffffff',
    fontSize: 30,
    textAlign: 'center',
    marginTop: 40,
  },
  iconView: {
    width: '30rem',
    height: '30rem',
    borderRadius: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: '15rem',
    top: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    workspaceId,
  };
};

const mapDispatchToProps = {
  sendTeamInvite: invitesOperations.sendTeamInvitesToServer,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AddTeamInviteContainer);
