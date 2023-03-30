import React, { useEffect, useState } from 'react';
import { Text, View, FlatList, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Snackbar } from 'react-native-paper';
import CustomerListItem from './CustomerListItem';
import MobileActionModal from '../MobileActionModal';
import InviteSuccess from './InviteSuccess';
import {
  useInviteViaEmailMutation,
  useReInviteCustomerMutation,
} from '@zonofi/seller-rtk-store';

const RenderCustomerFlatList = (props) => {
  const {
    customersList,
    onEdit,
    onPagination,
    isLoading,
    onNavigationToGroup,

    pageNo,
    fetchedAll,
  } = props;
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  const [snackBarMessage, setSnackBarMessage] = useState('');
  const [isReInviteSelected, setIsReInviteSelected] = useState(false);
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [reInviteCustomer, reInvite] = useReInviteCustomerMutation();
  const [inviteViaEmail, response] = useInviteViaEmailMutation();

  const onClickActions = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const getActionButtonTitle = (status) => {
    switch (status) {
      case 'N':
        return 'Invite';
      case 'P':
        return 'Re-Invite';
      case 'A':
        return 'Revoke Access';
      default:
        return '';
    }
  };
  const getActionButtonType = (status) => {
    switch (status) {
      case 'N':
        return 'invite';
      case 'A':
        return 'revoke';
      case 'P':
        return 'reinvite';
      default:
        return '';
    }
  };

  const renderSuccess = () => (
    <Snackbar
      //@ts-ignore
      visible={snackBarMessage}
      onDismiss={() => setSnackBarMessage('')}
    >
      {snackBarMessage}
    </Snackbar>
  );

  const onInvite = async (item) => {
    const { id } = item;
    const response = await props.inviteUploadedCustomer(id);
    setShowModal(false);
    if (response?.payload?.status === 200) {
      setSnackBarMessage('Customer was invited');
    }
  };

  const onReInvite = async (item) => {
    setIsReInviteSelected(true);
    const { phone, senderWorkspaceId } = item;
    const reInviteBody = { phone, senderWorkspaceId };
    // const response = await props.reInviteCustomer(reInviteBody);
    // setShowModal(false);
    // if (response?.payload?.status === 200) {
    //   setSnackBarMessage('Customer was reinvited');
    // }
  };

  const onInviteViaEmail = async (item) => {
    console.log('onInviteViaEmailMObile', item);
    const { id, senderWorkspaceId } = item;
    const reInviteBody = { inviteId: id, senderWorkspaceId };
    await inviteViaEmail(reInviteBody);
    setShowModal(false);
    setIsReInviteSelected(false);
  };
  useEffect(() => {
    if (response?.isSuccess) {
      setInviteSuccessModal(true);
    }
  }, [response]);

  const renderFooterItem = () => {
    if (isLoading) {
      return (
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: '#fff',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            marginBottom: 100,
            marginTop: 10,
          }}
        >
          <Text>{isLoading}</Text>
          <ActivityIndicator size="large" color="#1ebf7e" />
        </View>
      );
    } else {
      return <View style={{ height: 100 }} />;
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={customersList}
        numColumns={2}
        renderItem={(item) => {
          return (
            <CustomerListItem
              item={item.item}
              onClickActions={onClickActions}
            />
          );
        }}
        onEndReachedThreshold={0.6}
        onEndReached={() => {
          !fetchedAll && onPagination();
        }}
        ListFooterComponent={renderFooterItem}
      />
      {showModal && (
        <MobileActionModal
          isModalVisible={showModal}
          onModalClose={() => {
            setShowModal(false);
            setIsReInviteSelected(false);
          }}
          isCustomer={true}
          item={selectedItem}
          onEdit={() => {
            onEdit(selectedItem, pageNo);
            setShowModal(false);
          }}
          onInvite={() => onInvite(selectedItem)}
          onReInvite={() => onReInvite(selectedItem)}
          onInviteViaEmail={() => onInviteViaEmail(selectedItem)}
          onNavigationToGroup={() => {
            onNavigationToGroup(selectedItem);
            setShowModal(false);
          }}
          actionButton={
            isReInviteSelected
              ? [
                  {
                    title: 'Invite with Email',
                    type: 'inviteViaEmail',
                  },
                  {
                    title: 'Invite with SMS',
                    type: 'inviteViaSMS',
                  },
                  {
                    title: 'Share Link',
                    type: 'shareLink',
                  },
                  { title: 'Cancel', type: 'cancel' },
                ]
              : [
                  { title: 'Assign to a Group', type: 'groupAssignment' },
                  { title: 'Edit', type: 'edit' },
                  // {title: 'View', type: 'view'},
                  {
                    //@ts-ignore
                    title: getActionButtonTitle(selectedItem?.status),
                    //@ts-ignore
                    type: getActionButtonType(selectedItem?.status),
                  },
                  { title: 'Cancel', type: 'cancel' },
                ]
          }
        />
      )}
      {inviteSuccessModal && (
        <InviteSuccess
          inviteSuccessModal={inviteSuccessModal}
          setInviteSuccessModal={setInviteSuccessModal}
        />
      )}
      {renderSuccess()}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginVertical: '10rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleView: {
    width: '84rem',
    height: '84rem',
    borderRadius: '42rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10rem',
  },
  modalContainer: {
    // height: height * 0.4,
    // paddingHorizontal: '26rem',
    backgroundColor: 'red',
    paddingBottom: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    // width: '100%',
  },
  panelSymbol: {
    width: '50rem',
    height: 6,
    borderRadius: 4,
    alignSelf: 'center',
    backgroundColor: '#4a4c58',
    marginTop: 12,
    marginBottom: 10,
  },
});

export default RenderCustomerFlatList;
