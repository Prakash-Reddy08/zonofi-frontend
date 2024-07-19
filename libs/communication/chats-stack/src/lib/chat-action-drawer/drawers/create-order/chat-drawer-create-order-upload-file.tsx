import React, { useState } from 'react';
import {
  Button,
  Strings,
  ThemeContext,
  colors,
  getDocumentAsync,
  getFileSize,
  TostMsg,
} from '@zonofi/shared';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import {
  actionToastContent,
  MultiToastType,
  MessageType,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  usePublishToBotMutation,
  getSelectedThreadCustomer,
} from '@zonofi/seller-rtk-store';
import uuid from 'react-native-uuid';
import { Toast, ToastType } from '@zonofi/seller-design-system';

interface ChatDrawerForCreateOrderProps<T> {
  onCloseDrawer: () => void;
  publishMessage: (type: MessageType, data: File, text?: string) => void;
}

interface fileData {
  uri: string;
  type: string;
  data: any;
}

export const ChatDrawerCreateOrderUploadFileTab = <T,>({
  onCloseDrawer,
  publishMessage,
}: ChatDrawerForCreateOrderProps<T>) => {
  const { theme } = React.useContext(ThemeContext);

  // upload file variables
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileUploaded, setFileUploaded] = useState(false);
  const [error, setError] = useState('');
  const [cancelUploadWarningModal, setCancelUploadWarningModal] =
    useState(false);
  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const channel = useAppSelector(getCurrentChannel);

  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);
  const isActive = selectedCustomer
    ? selectedCustomer?.isActive === 1
      ? true
      : false
    : true;
  const ALLOWED_MIME_TYPES = ['text/csv'];

  const checkIsValidFile = (file: File | any) => {
    if (!ALLOWED_MIME_TYPES.includes(file.type)) return false;
    const fileNameParts = file.name.split('.');
    if (fileNameParts.length === 2) return true;
    const regex = /^(?=.*[0-9\s/-])[a-zA-Z0-9\s/-]+$/;
    const valid = regex.test(fileNameParts[fileNameParts.length - 2]);
    return valid;
  };

  React.useEffect(() => {
    if (postBotMessageAPIResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'uploaded',
        entity: 'file',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      onCloseDrawer();
    }
  }, [postBotMessageAPIResponse]);

  React.useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  const renderUploadButton = () => {
    const openFileSelector = () => {
      getDocumentAsync({})
        .then((result) => {
          const file = result?.output[0].file;
          setFileData({
            uri: result?.output[0].uri as string,
            type: result?.output[0].file.type,
            data: result?.output[0].data,
          });
          setUploadedFileDetails(file);
          setFileUploaded(true);
        })
        .catch((err) => {
          console.log('err: ', err);
        });
    };

    return fileUploaded ? (
      <div
        style={{
          ...{
            minHeight: 144,
            border: '2px dashed #D5DBE8',
            borderRadius: 4,
            padding: '25',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            marginTop: 12,
            backgroundColor: colors.white.color,
          },
        }}
      >
        <Icon
          type="antdesign"
          name="file1"
          color={theme.text.primary}
          size={24}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1%',
          }}
        />
        <Text
          style={[
            { color: theme.text.primary },
            {
              marginBottom: 6,
            },
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {uploadedFileDetails?.name}
        </Text>
        <div style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Text style={{ ...{ color: '#9295A5' }, ...theme.fontConfig.italic }}>
            {`${fileSize.size} ${fileSize.unit} - `}
          </Text>
          <Text
            style={{
              ...{ color: '#9295A5' },

              ...{
                ...theme.fontConfig.italic,
                color: !_.isEmpty(error)
                  ? theme.status.danger
                  : theme.status.success,
              },
            }}
          >
            {!_.isEmpty(error) ? error : `Uploaded`}
          </Text>
        </div>
        <div
          style={{
            backgroundColor: !_.isEmpty(error)
              ? theme.status.danger
              : theme.status.success,
            height: 3,
            borderRadius: 5,
            width: 150,
            alignSelf: 'center',
            marginTop: 10,
            marginBottom: 10,
          }}
        />
        {!_.isEmpty(error) ? (
          <Text
            style={{
              ...theme.fontConfig.bold,
              color: colors.steelBlue.color,
              fontSize: 14,
            }}
            onPress={() => openFileSelector()}
          >
            Reupload File
          </Text>
        ) : (
          <Text
            style={{
              ...theme.fontConfig.bold,
              color: colors.steelBlue.color,
              fontSize: 14,
            }}
            onPress={() => {
              cancelUpload();
            }}
          >
            Cancel Upload
          </Text>
        )}
      </div>
    ) : (
      <div
        style={{
          ...{
            border: '2px dashed #D5DBE8',
            borderRadius: 4,
            padding: '5%',
            textAlign: 'center',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            marginTop: 12,
            minHeight: 144,
            backgroundColor: '#ecf0f4',
          },
        }}
        onClick={() => {
          openFileSelector();
        }}
      >
        <Icon
          type="feather"
          name="upload"
          color={theme.text.primary}
          size={24}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1%',
          }}
        />
        <Text
          style={[
            { color: theme.text.primary },
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          Upload Order File
        </Text>
        <Text
          style={[
            { color: '#9295A5' },
            {
              fontFamily: theme.fontConfig.italic.fontFamily,
            },
          ]}
        >
          csv file of maximum 5 mb size is supported.
        </Text>
      </div>
    );
  };

  const renderDescription = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          ...theme.fontConfig.regular,
          marginTop: 32,
          fontSize: 14,
        }}
      >
        {' '}
        Upload csv file to create order
      </div>
    );
  };

  const currentChannel = useAppSelector(getCurrentChannel);

  const renderCreateOrderButton = () => {
    return (
      <Button
        variant={'plain'}
        text={
          postBotMessageAPIResponse?.isLoading ? 'Creating...' : 'Create Order'
        }
        isLoading={postBotMessageAPIResponse?.isLoading}
        onPress={() => {
          if (isActive) {
            const formData = new FormData();
            formData.append('file', uploadedFileDetails);
            formData.append(
              'activity',
              JSON.stringify({
                type: 'create',
                intent: 'order',
                conversation: { id: uuid.v4() },
                channelId: currentChannel?.id,
                inviteId: currentChannel?.customerId,
                workspaceId: sellerWorkspaceId,
              })
            );
            postBotMessage({
              body: { formData, sellerWorkspaceId },
            });
          } else {
            setToastMsg({
              toast: true,
              toastType: ToastType.ERROR,
              msg: `${channel?.channelName ?? 'customer'} is Locked`,
              title: `Error`,
            });
          }
        }}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={'rgb(68, 129, 180)'}
        outerStyle={{ marginTop: 32 }}
        style={{
          marginBottom: 10,
          minHeight: 42,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          borderRadius: 4,
        }}
        textStyle={[
          theme.fontConfig.bold,
          {
            alignSelf: 'center',
            color: true ? colors.white.color : theme.disabledButton.text,
          },
        ]}
      />
    );
  };

  return (
    <>
      {renderDescription()}
      {renderUploadButton()}
      {renderCreateOrderButton()}
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </>
  );
};
