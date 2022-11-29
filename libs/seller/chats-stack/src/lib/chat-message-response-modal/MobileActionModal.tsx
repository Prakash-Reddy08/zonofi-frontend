import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-easy-icon';
import Modal from 'react-native-modal';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';

const width = Dimensions.get('screen').width;
const height = Dimensions.get('window').height;

export const MobileActionModal = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const {
    isModalVisible,
    onModalClose,
    onDeleteMessage,
    onEditMessage,
    onCopyMessage,
    handleReply,
    onForwardMessage,
    actionButton,
    onPressCamera,
    onPressGallery,
    onPressDocument,
  } = props;

  const renderItem = (title, actionType) => {
    let textColor =
      actionType === 'delete'
        ? '#e85b49'
        : actionType === 'cancel'
        ? '#fff'
        : '#9295a5';
    let backgroundColor =
      actionType === 'delete'
        ? '#382a31'
        : actionType === 'cancel'
        ? 'transparent'
        : '#2f303b';
    return (
      <TouchableOpacity
        onPress={() => {
          onHandleMsgType(actionType);
        }}
        style={[styles.actionButton, { backgroundColor: backgroundColor }]}
      >
        {actionType === 'reply' && (
          <Icon
            type="material"
            name="reply"
            style={styles.editIcon}
            color="#9295a5"
          />
        )}
        {actionType === 'forward' && (
          <Icon
            type="entypo"
            name="forward"
            style={styles.editIcon}
            color="#9295a5"
          />
        )}
        {actionType === 'delete' && (
          <Icon
            type="antdesign"
            name="delete"
            style={styles.editIcon}
            color="#e85b49"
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
      case 'delete':
        onDeleteMessage();
        break;
      case 'forward':
        onForwardMessage();
        break;
      case 'cancel':
        onModalClose();
        break;
      case 'copy':
        onCopyMessage();
        break;
      case 'reply':
        handleReply();
        break;
      case 'camera':
        onPressCamera();
        break;
      case 'gallery':
        onPressGallery();
        break;
      case 'document':
        onPressDocument();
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
      // onSwipeCancel={() => this.handleCropModal(false)}
      useNativeDriver={false}
      hideModalContentWhileAnimating
      style={{
        margin: 0,
        justifyContent: 'flex-end',
        position: 'absolute',
        height: height,
        backgroundColor: 'rgba(68, 68, 68, 0.6)',
        width: width,
      }}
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
          <View style={{ marginTop: 5 }}>
            {actionButton.map((item) => {
              if (!_.isEmpty(item)) {
                return renderItem(item?.title, item?.type);
              }
            })}
          </View>
        </View>
      </View>
      {/* <View style={[styles.modalContainer, {backgroundColor: colors.white}]}>
        {renderItem('Delete Message', 'delete')}
        {renderItem('Edit Message', 'edit')}
        {renderItem('Copy Message', 'copy')}
        {renderItem('Reply', 'reply')}
      </View> */}
    </Modal>
  );
};

const styles = EStyleSheet.create({
  modalContainer: {
    // height: height * 0.4,
    // paddingHorizontal: '26rem',
    backgroundColor: '#24252f',
    paddingBottom: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    width: '100%',
  },
  panelSymbol: {
    width: '50rem',
    height: 6,
    borderRadius: 4,
    alignSelf: 'center',
    backgroundColor: '#4a4c58',
    marginVertical: 20,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    margin: '12rem',
    letterSpacing: '1.4rem',
  },
  actionButton: {
    backgroundColor: '#34353e',
    width: '350rem',
    height: '56rem',
    borderRadius: '6rem',
    marginHorizontal: '15rem',
    marginVertical: '7rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  editIcon: {
    fontSize: '22rem',
    // color: '#9295a5',
    marginRight: '5rem',
  },
});
