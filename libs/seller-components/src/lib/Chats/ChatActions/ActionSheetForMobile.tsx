import React from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-easy-icon';
import Modal from 'react-native-modal';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

const ActionSheetForMobile = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize } = theme;
  const { isModalVisible, onModalClose, onPressCamera, onPressGallery } = props;

  const renderItem = (title, actionType) => {
    let textColor = actionType === 'cancel' ? '#fff' : '#9295a5';
    let backgroundColor = actionType === 'cancel' ? 'transparent' : '#2f303b';
    return (
      <TouchableOpacity
        onPress={() => {
          onHandleMsgType(actionType);
        }}
        style={[styles.actionButton, { backgroundColor: backgroundColor }]}
      >
        {actionType === 'gallery' && (
          <Icon
            type="ionicon"
            name="image"
            size={22}
            color="#9295a5"
            style={styles.editIcon}
          />
        )}
        {actionType === 'camera' && (
          <Icon
            type="ionicon"
            name="camera"
            size={24}
            color="#9295a5"
            style={styles.editIcon}
          />
        )}
        <Text
          style={[
            //@ts-ignore
            fonts.semiBold,
            fontSize.p2,
            { color: textColor },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };
  const onHandleMsgType = (type) => {
    switch (type) {
      case 'camera':
        onPressCamera();
        break;
      case 'cancel':
        onModalClose();
        break;
      case 'gallery':
        onPressGallery();
        break;
      default:
        break;
    }
  };
  return (
    <Modal
      isVisible={isModalVisible}
      onBackButtonPress={onModalClose}
      onBackdropPress={onModalClose}
      onSwipeComplete={onModalClose}
      swipeDirection="down"
      swipeThreshold={50}
      style={{
        margin: 0,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        position: 'absolute',
        height: height,
        backgroundColor: 'rgba(68, 68, 68, 0.6)',
        width: width,
      }}
      useNativeDriver={false}
      hideModalContentWhileAnimating
    >
      <View style={styles.modalContainer}>
        <View style={styles.panelSymbol} />
        <View style={styles.container}>
          <Text
            style={[
              styles.heading,
              //@ts-ignore
              fonts.semiBold,
              fontSize.p1,
              { color: '#9295a5' },
            ]}
          >
            MORE OPTIONS
          </Text>
          <View>
            {renderItem('Camera', 'camera')}
            {renderItem('Gallery', 'gallery')}
            {renderItem('Cancel', 'cancel')}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  modalContainer: {
    width: '100%',
    // height: height * 0.4,
    paddingHorizontal: '26rem',
    backgroundColor: '#24252f',
    paddingBottom: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  panelSymbol: {
    width: '50rem',
    height: 6,
    borderRadius: 4,
    alignSelf: 'center',
    backgroundColor: '#4a4c58',
    marginTop: 20,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    marginVertical: '25rem',
    letterSpacing: '1.4rem',
  },
  actionButton: {
    backgroundColor: '#34353e',
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    marginVertical: '7rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  editIcon: {
    marginRight: '5rem',
  },
});

export default ActionSheetForMobile;
