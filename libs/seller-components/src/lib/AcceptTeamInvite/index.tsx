import React, { useState } from 'react';
import { Text, View, Image, ScrollView } from 'react-native';
import { useTheme, Button, Modal } from 'react-native-paper';
import { connect } from 'react-redux';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
// import { BlurView } from 'expo-blur';
import {
  workspacesOperations,
  invitesOperations,
  userOperations,
  sessionOperations,
  dispatch,
  Api,
} from '@zonofi/seller-store';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import Logo from '../../Assets/ZonoLogoSimple.png';
import ImageAsset from '../../Assets/TeamCycling.png';
import SuccessInviteScreen from '../SuccessInviteScreen/SuccessInviteScreen';

const isWebPlatform = isWeb();

const AcceptTeamInvite = (props) => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const theme = useTheme();
  const linkTo = useLinkTo();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const { updateUser, teamInviteData, user } = props;

  const onClick = () => {
    dispatch(
      sessionOperations.writeSessionData({
        param: 'isSuccess',
        value: false,
      })
    );
  };

  const renderModal = () => {
    return (
      <Modal
        visible={showSuccessModal}
        onDismiss={onClick}
        //@ts-ignore
        animationType="fade"
        transparent={true}
      >
        {/* <BlurView intensity={60} style={styles.ModalBackground}> */}
        <View style={styles.Modal}>
          <SuccessInviteScreen />
        </View>
        {/* </BlurView> */}
      </Modal>
    );
  };

  const handleAcceptInvite = async () => {
    let teamInviteId = teamInviteData[0].id;
    const response = await Api.put(`teaminvite/accept/${teamInviteId}`);
    if (response?.data.success) {
      // getWorkspace();
      props.writeSessionData({
        param: 'isSuccess',
        value: true,
      });
      if (isWebPlatform) {
        setShowSuccessModal(true);
      } else {
        linkTo('/teaminvite-success');
      }
    }
  };

  const renderLogo = () => <Image style={styles.logo} source={{ uri: Logo }} />;

  const inviteeName = teamInviteData[0]?.senderWorkspace?.userName ?? '';
  const workspaceName =
    teamInviteData[0]?.senderWorkspace?.spaceName ?? 'johnson & johnson';

  const renderButton = () => (
    <LinearGradient
      colors={['#50c9ff', '#007ab2']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 1.0 }}
      style={styles.linearGradient}
    >
      <Button
        uppercase={false}
        style={[styles.button]}
        disabled={false}
        onPress={() => {
          handleAcceptInvite();
          AnalyticsService.logEvent({
            category: 'Team Invite',
            action: 'team_invite_Accepted',
          });
        }}
      >
        <Text
          style={[
            //@ts-ignore
            fonts.semiBold,
            fontSize.p2,
            //@ts-ignore
            { color: colors.white, letterSpacing: 0 },
          ]}
        >
          Accept the Invite
        </Text>
      </Button>
    </LinearGradient>
  );

  const renderImage = () => (
    <Image
      style={styles.imageAsset}
      //@ts-ignore
      source={ImageAsset}
    />
  );

  const renderContent = () => (
    <View>
      <Text style={[styles.textLine1, fonts.regular]}>
        You have been invited to the firm
      </Text>
      <Text
        style={[
          styles.textLine2,
          //@ts-ignore
          fonts.semiBold,
        ]}
      >
        {workspaceName}
      </Text>
      <Text style={[styles.textLine3, fonts.regular]}>by {inviteeName}</Text>
      <Text style={[styles.textLine4, fonts.regular]}>
        Zono works best when you are a part of a team.
      </Text>
      <Text style={[styles.textLine5, fonts.regular]}>
        Accept the invite and start collaborating with your team members from{' '}
        {workspaceName}
      </Text>
    </View>
  );

  const ContentTag = isWebPlatform ? View : ScrollView;

  return (
    <>
      <LinearGradient
        colors={['#21222b', '#000000']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          overflow: 'hidden',
        }}
      >
        <ContentTag
          style={isWebPlatform ? styles.modalContentWeb : styles.modalContent}
        >
          {renderLogo()}
          <View style={isWebPlatform ? { flexDirection: 'row' } : {}}>
            <View style={styles.leftSection}>{renderImage()}</View>
            <View style={styles.rightSection}>{renderContent()}</View>
          </View>
          {renderButton()}
        </ContentTag>
      </LinearGradient>
      {isWebPlatform && renderModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  modalContentWeb: {
    backgroundColor: '#21222b',
    alignItems: 'center',
    width: '865rem',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 'auto',
    marginBottom: 'auto',
    borderRadius: 22,
  },
  modalContent: {
    marginLeft: 'auto',
    marginRight: 'auto',
    borderRadius: 5,
    flex: 1,
  },
  logo: {
    width: '82rem',
    height: '80rem',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: !isWebPlatform ? '40rem' : '90rem',
  },
  imageAsset: {
    width: '325rem',
    height: '235rem',
  },
  button: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  linearGradient: {
    width: '360rem',
    borderRadius: '6rem',
    marginTop: '41rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
    marginBottom: 40,
  },
  text: {
    color: '#fff',
    textAlign: 'center',
    flexShrink: 1,
  },
  textLine1: {
    color: '#fff',
    textAlign: 'center',
    fontSize: isWebPlatform ? 13 : 14,
  },
  textLine2: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    marginTop: 5,
  },
  textLine3: {
    color: '#fff',
    textAlign: 'center',
    fontSize: isWebPlatform ? 13 : 14,
    marginTop: 5,
  },
  textLine4: {
    color: '#9295a5',
    textAlign: 'center',
    fontSize: 14,
    marginTop: 35,
  },
  textLine5: {
    color: '#9295a5',
    textAlign: 'center',
    fontSize: 14,
    marginTop: 14,
  },
  leftSection: {
    marginTop: !isWebPlatform ? '60rem' : '40rem',
    marginLeft: 40,
    marginRight: 40,
  },
  rightSection: {
    marginTop: !isWebPlatform ? '60rem' : '40rem',
    marginLeft: 40,
    marginRight: 40,
    flexShrink: 1,
    justifyContent: 'center',
  },
  ModalBackground: {
    width: '100%',
    height: '100%',
    paddingTop: '50%',
    paddingBottom: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.97)',
    // paddingBottom: 20,
  },
  Modal: {
    borderRadius: 22,
    width: '547rem',
    margin: 'auto',
    shadowColor: '#000',
    borderWidth: 1,
  },
});

const mapStateToProps = () => {
  return {
    teamInviteData: invitesOperations.getAllRecievedTeamInvites(),
    user: userOperations.getUser(),
  };
};

const mapDispatchToProps = {
  getWorkspace: workspacesOperations.getWorkspacesFromServer,
  updateUser: userOperations.updateUser,
  writeSessionData: sessionOperations.writeSessionData,
};

export default connect(mapStateToProps, mapDispatchToProps)(AcceptTeamInvite);
