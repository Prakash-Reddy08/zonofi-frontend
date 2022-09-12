import React from 'react';
import { View, Modal, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
// import {BlurView} from 'expo-blur';
import { connect } from 'react-redux';
import {
  ForwardLayout,
  NewChatLayout,
  CreateWorkspaceInsideAppLayout,
  AddChannelLayout,
} from '../screens';
import { sessionOperations } from '@zonofi/seller-store';
import Icon from 'react-native-easy-icon';

const RootModal = (props) => {
  const { isModalVisible, oncloseModal, url } = props;
  // console.log('props in Root modal', props);
  const onClose = () => {
    oncloseModal({ param: 'rootModal', value: { visible: false, url: '' } });
  };

  const getPathAndParamsFromUrl = (url) => {
    let path = url.split('?')[0];

    let regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;
    while ((match = regex.exec(url))) {
      params[match[1]] = match[2];
    }
    return { path, params };
  };

  const renderPath = () => {
    let { path, params } = getPathAndParamsFromUrl(url);
    // console.log('path in root modal', path, params);
    if (path === '/createchannel') {
      return <AddChannelLayout {...props} />;
    } else if (path === '/forward') {
      return <ForwardLayout {...props} urlParams={params} />;
    } else if (path === '/newchat') {
      return <NewChatLayout {...props} urlParams={params} />;
    } else if (path.startsWith('/workspace/create')) {
      return (
        <CreateWorkspaceInsideAppLayout
          {...props}
          urlParams={params}
          url={url}
        />
      );
    } else {
      return null;
    }
  };
  return (
    <View>
      <Modal
        animationType="fade"
        transparent
        visible={isModalVisible}
        onRequestClose={onClose}
      >
        {/* <BlurView intensity={60} style={styles.modalBackground}> */}
        <View style={styles.modal}>
          <TouchableOpacity style={styles.iconView} onPress={onClose}>
            <Icon name="close-sharp" type="ionicon" style={styles.iconStyles} />
          </TouchableOpacity>
          {renderPath()}
        </View>
        {/* </BlurView> */}
      </Modal>
    </View>
  );
};

const styles = EStyleSheet.create({
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    paddingBottom: 20,
  },
  modal: {
    width: 547,
    height: '80%',
    //height: '60%',
    margin: 'auto',
    borderRadius: 12,
    // paddingHorizontal: 60,
    backgroundColor: '#21222b',
    // shadowColor: '#000',
  },
  iconView: {
    position: 'absolute',
    top: '25rem',
    right: '25rem',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  iconStyles: {
    color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({ sessionData }) => {
  const isModalVisible = sessionData?.session?.rootModal?.visible ?? false;
  const url = sessionData?.session?.rootModal?.url ?? '';
  return {
    isModalVisible,
    url,
  };
};

const mapDispatchToProps = {
  oncloseModal: sessionOperations.writeSessionData,
};

export default connect(mapStateToProps, mapDispatchToProps)(RootModal);
