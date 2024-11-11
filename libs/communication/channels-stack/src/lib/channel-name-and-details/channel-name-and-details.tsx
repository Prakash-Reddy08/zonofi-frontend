import * as React from 'react';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import { ThemeContext } from '@zonofi/shared';
import {
  ChannelTypeEnum,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useCreateChannelMutation,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';

export interface IChannelNameAndDetailsProps {
  disableInput?: boolean;
}

export const ChannelNameAndDetails: React.FC<IChannelNameAndDetailsProps> = ({
  disableInput,
}) => {
  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId = selectedPrincipal.workspaceId;
  const currentChannel = useAppSelector(getCurrentChannel);
  const currentChannelName = currentChannel?.channelName;
  const [channelName, setChannelName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [btnDisabled, setBtnDisabled] = React.useState(true);
  const validationError = false;
  const { theme } = React.useContext(ThemeContext);
  const [updateChannelAPI, updateChannelAPIResponse] =
    useCreateChannelMutation();

  const onRename = () => {
    updateChannelAPI({
      workspaceId: workspaceId,
      inviteId: inviteId ? inviteId : '',
      channelName: channelName,
      folderId: currentChannel?.folderId || '',
      emojiId: currentChannel?.emojiId,
      id: currentChannel?.id,
      sellerWorkspaceId:
        sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
    });
  };

  const isThread = React.useMemo(() => {
    return currentChannel?.channelSubType === ChannelTypeEnum.ISSUETHREAD;
  }, [currentChannel]);

  React.useEffect(() => {
    if (currentChannelName) {
      setChannelName(startCase(camelCase(currentChannelName)));
    }
  }, [currentChannelName]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: '60%',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.bold,
          fontSize: 20,
          marginBottom: 32,
        }}
      >
        {isThread ? 'About Thread' : 'About Channel'}
      </div>
      <ChannelNameInput
        channelName={channelName}
        setCreateClicked={setCreateClicked}
        setChannelName={(val) => {
          setChannelName(val);
          setBtnDisabled(false);
        }}
        validationError={validationError}
        disableInput={disableInput || false}
        selectedEmojiId=""
        btnDisabled={btnDisabled}
        onRename={onRename}
        showSaveBtn={true}
        isUpdating={updateChannelAPIResponse?.isLoading}
        isThread={isThread}
      />
    </div>
  );
};

export default ChannelNameAndDetails;
