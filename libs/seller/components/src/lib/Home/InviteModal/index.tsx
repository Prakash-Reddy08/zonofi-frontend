import React from 'react';
import { Modal, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import {
  getUserData,
  getWorkspaceId,
  store,
  useAcceptPrincipalInviteMutation,
  useAcceptTeamInviteMutation,
  useAppSelector,
  useLazyGetTeamInviteQuery,
} from '@zonofi/seller-rtk-store';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';

interface InviteModalProps {
  setModalVisible: (visible: boolean) => void;
  modalVisible: boolean;
  inviteId: string;
  type: 'PrincipalInvite' | 'TeamInvite';
}

const InviteModal: React.FC<InviteModalProps> = ({
  setModalVisible,
  modalVisible,
  inviteId,
  type,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;

  const [fetchReceivedTeamInvites] = useLazyGetTeamInviteQuery();
  const [acceptTeamInvite] = useAcceptTeamInviteMutation();
  const [acceptPrincipalTeamInvite] = useAcceptPrincipalInviteMutation();
  const user = getUserData(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);

  const onAcceptInvite = async () => {
    if (!_.isEmpty(inviteId)) {
      const response =
        type === 'TeamInvite'
          ? await acceptTeamInvite(inviteId).unwrap()
          : await acceptPrincipalTeamInvite({
              inviteId: inviteId,
              workspaceId: workspaceId,
              phoneNumber: user?.mobile,
            }).unwrap();

      if (response.success) {
        console.log(response, 'Success Accept');
        await fetchReceivedTeamInvites();
      }
      if (response) {
        console.log(response, 'Error accept modal');
        setModalVisible(false);
      }
    } else {
      console.log(inviteId, 'Error, InviteId Not Found');
      setModalVisible(false);
    }
  };
  return (
    <View>
      <Modal
        animationType="none"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.confirmDealModal}>
          <View
            style={[
              styles.container,
              {
                backgroundColor: colors.bgColor1,
                height: 250,
                width: 280,
              },
            ]}
          >
            <View
              style={{
                paddingTop: 20,
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '60%',
                minHeight: '60%',
                paddingHorizontal: 10,
              }}
            >
              <Text style={[fontSize.h4, fonts.bold, { color: colors.blue }]}>
                {type === 'PrincipalInvite'
                  ? `Accept Principal Invite`
                  : `Accept Team Invite`}
              </Text>
              <Text
                style={[
                  fontSize.p2,
                  fonts.regular,
                  styles.subTitle,
                  {
                    color: colors.white,
                  },
                ]}
              >
                The connection adds you to the team to collaborate & communicate
                with other members of the team
              </Text>
            </View>
            <View>
              <TouchableOpacity
                onPress={onAcceptInvite}
                style={[
                  styles.button,
                  {
                    backgroundColor: colors.buttonColor,
                  },
                ]}
              >
                <Text
                  style={[fontSize.p2, fonts.bold, { color: colors.white }]}
                >
                  Yes, Connect me to the team
                </Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.negotiateCloseButton}
              onPress={() => setModalVisible(false)}
            >
              <Icon
                style={{ color: colors.textColor2, fontSize: 30 }}
                name="md-close-circle"
                type={'ionicon'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  confirmDealModal: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(52, 52, 52, 0.8)',
  },
  container: {
    borderRadius: 8,
    paddingVertical: 10,
  },
  negotiateCloseButton: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  subTitle: {
    textAlign: 'center',
  },
  button: {
    padding: 10,
    borderRadius: 4,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    minWidth: '85%',
    width: '88%',
  },
});

export default InviteModal;
