import React, { useContext, useState } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import TeamDetailsWeb from './TeamDetails.web';
import {
  getWorkspaceId,
  useAppSelector,
  useSendTeamMemberInviteMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';

interface InviteTeamProps {
  onModalClose: () => void;
}

interface Data {
  name: string;
  phone: string;
  userType: string;
}

const AddTeamInviteContainer = (props: InviteTeamProps) => {
  const theme2 = useTheme() as any;
  const { onModalClose } = props;
  const [data, setData] = useState<Data[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [errMsg, setErrMsg] = useState('');
  const [sendTeamInvite] = useSendTeamMemberInviteMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const onSend = async () => {
    setIsLoading(true);
    console.log('onSend', data);
    let nameCount = 0;
    let numberCount = 0;
    let userTypeCount = 0;
    // let newData = [{...data[0], phone: `091${data[0].phone}`}];
    const newData = [];
    data.forEach((i) => {
      if (i.name === undefined) {
        nameCount++;
      } else if (i.name.length < 4) {
        nameCount++;
      }
      if (i.phone === undefined) {
        numberCount++;
      } else if (i.phone.length < 10) {
        numberCount++;
      }
      if (i.userType === undefined) {
        userTypeCount++;
      } else if (i.userType.length === 0) {
        userTypeCount++;
      }
      newData.push({
        phone: `091${i.phone}`,
        userType: i.userType,
        name: i.name,
      });
    });

    if (nameCount === 0 && numberCount === 0 && userTypeCount === 0) {
      console.log('newData', newData);
      const teamInviteObj = {
        senderWorkspaceId: workspaceId,
        invites: newData,
      };
      await sendTeamInvite(teamInviteObj);
      setIsLoading(false);
      onModalClose();
    } else if (nameCount > 0) {
      setIsLoading(false);
      // AlertMessage('INVALID NAME', 'Please enter a valid name');
      setErrMsg('Please enter a valid name');
    } else if (numberCount > 0) {
      setIsLoading(false);
      // AlertMessage('INVALID PHONE', 'Please enter a valid mobile number');
      setErrMsg('Please enter a valid mobile number');
    } else if (userTypeCount > 0) {
      setIsLoading(false);
      // AlertMessage('INVALID ROLE', 'Please select the role');
      setErrMsg('Please select the role');
    }
  };

  const teamDetailsProps = {
    data,
    setData,
    onSend,
    isLoading,
    errMsg,
  };

  return (
    <View
      style={[styles['wrapper'], { backgroundColor: theme.drawer.background }]}
    >
      <Text
        style={[fonts.regular, styles['header'], { color: theme.text.primary }]}
      >
        {' '}
        Add Team{' '}
      </Text>
      <TouchableOpacity style={styles['iconView']} onPress={onModalClose}>
        <Icon
          type={'antdesign'}
          name={'close'}
          style={{ marginLeft: 'auto' }}
          color={colors.manatee.color}
          size={22}
        />
      </TouchableOpacity>
      <TeamDetailsWeb {...teamDetailsProps} />
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    borderRadius: 22,
  },
  header: {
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

export default AddTeamInviteContainer;
