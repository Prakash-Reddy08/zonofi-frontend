import React, { useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, Avatar } from '@zonofi/shared';
import {
  getPrincipalInvite,
  useAcceptPrincipalInviteMutation,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface InviteProps {
  setModalVisible: (id: string) => void;
  principalName?: string;
  selectedId: string;
  onAcceptInvite: (id: string) => void;
}

export const PendingInvite: React.FC<InviteProps> = ({
  setModalVisible,
  principalName,
  selectedId,
  onAcceptInvite,
}) => {
  const invite = useAppSelector(getPrincipalInvite);
  const currentTheme = useContext(ThemeContext);
  const [acceptPrincipalTeamInvite, response] =
    useAcceptPrincipalInviteMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  //@ts-ignore
  const { theme } = currentTheme;
  // const onAcceptInvite = () => {
  // if (!_.isEmpty(invite)) {
  // acceptPrincipalTeamInvite({
  //   inviteId: invite[0].id,
  //   workspaceId: workspaceId,
  // });
  // }
  // };
  // React.useEffect(() => {
  //   if(response.isSuccess && response.data) {
  //     inviteSuccess(selectedId)
  //   }
  // },[response])

  return (
    <View
      style={[
        styles.sectionWrapper,
        {
          backgroundColor: theme.principalSelection.background,
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: theme.enableEdit
            ? theme.principalSelection.border
            : '#6BBE4D',
        },
      ]}
    >
      <Avatar title={principalName ? principalName : 'NA'} size={40} />
      <View style={styles.section}>
        <Text
          style={[
            styles.snackBarSubTitle,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
          ]}
        >
          {principalName} wants to connect with you
        </Text>
        <Text
          style={[
            styles.infoTextLight,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
            },
          ]}
        >
          Come be part of their distribution network.
        </Text>
      </View>
      <TouchableOpacity onPress={() => onAcceptInvite(selectedId)}>
        <LinearGradient
          colors={['#4481B4', '#22415A']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={[styles.snackBarSubTitle, { fontWeight: '600' }]}>
            Accept Invite
          </Text>
        </LinearGradient>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {}}
        // setModalVisible(selectedId)
      >
        <Icon
          name="close"
          color={theme.text.primary}
          size={18}
          type={'antdesign'}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    flexBasis: '98%',
    marginLeft: 12,
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    width: '100%',
    maxWidth: 299,
  },
  snackBarSubTitle: {
    color: 'white',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  sectionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 4,
    width: '100%',
    minWidth: 570,
    maxWidth: 570,
    paddingVertical: 14,
    height: 78,
    backgroundColor: '#F7F9FD',
  },
  image: {
    width: 62,
    height: 62,
  },
  infoTextLight: {
    fontSize: 12,
  },
  button: {
    width: 113,
    height: 34,
    borderRadius: 6,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PendingInvite;
