import {
  commsSlice,
  dispatch,
  getActionToastData,
  getCurrentChannel,
  getWorkspaceId,
  updateActionToastDataVisibility,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  MultiToastType,
  SHARED_SVGS,
  ThemeContext,
  actionToastContent,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Modal } from 'react-bootstrap';
import { AddChannelMembersModalContent } from '../add-channel-members-modal-content/add-channel-members-modal-content';
import { SkipModal } from '../skip-modal/skip-modal';
import Clipboard from '@react-native-clipboard/clipboard';
import { MultiToast } from '@zonofi/seller-design-system';

/* eslint-disable-next-line */
export interface AddChannelMembersProps {
  open: boolean;
  onClose: () => void;
  isNewChannel?: boolean;
  tabSelection: string;
}

export const AddChannelMembers: React.FC<AddChannelMembersProps> = ({
  open,
  onClose,
  isNewChannel = false,
  tabSelection,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [fetchCfa] = useLazyGetAllLocationsQuery();
  const [skipModal, setSkipModal] = React.useState<boolean>(false);
  const currentChannel = useAppSelector(getCurrentChannel);

  const { theme } = useContext(ThemeContext);

  React.useEffect(() => {
    fetchDivisions({ workspaceId, dispatchFilter: true });
    fetchCfa({ workspaceId });
  }, [workspaceId]);

  const ShareModal: React.FC = () => {
    const { theme } = useContext(ThemeContext);
    const actionToastData = useAppSelector(getActionToastData);

    return (
      <div
        style={{
          background: theme.primary,
          border: '1px solid #C9CCD680',
          borderRadius: 4,
          padding: 24,
          position: 'fixed',
          top: 130,
          right: 270,
        }}
      >
        <div
          style={{
            ...theme.fontConfig.bold,
            color: theme.text.primary,
            fontSize: 16,
          }}
        >
          SHARE INVITE
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
            fontSize: 14,
            paddingTop: 24,
          }}
        >
          Send a invite link to you customers to join the channel.
        </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            ...globalStyles.borderRd8,
            ...globalStyles.p12,
            ...globalStyles.mT8,
            background: '#F5F5F5',
            border: '1px solid #DFE0E080',
          }}
        >
          <span
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              fontSize: 16,
            }}
          >
            {`${
              window.location.hostname === 'localhost' ? 'http' : 'https'
            }://${window.location.host}
            /channels/invite?channelId=${currentChannel.id}
            &principalWorkspaceId=${workspaceId}`}
          </span>
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              const protocol =
                window.location.hostname === 'localhost' ? 'http' : 'https';
              const string = `${protocol}://${window.location.host}/channels/invite?channelId=${currentChannel.id}&principalWorkspaceId=${workspaceId}`;
              Clipboard.setString(string);
              const actionToastContentData = actionToastContent({
                actionPerformed: 'copied',
                entity: 'link',
              });
              dispatch(
                commsSlice.actions.updateActionToastData({
                  visibility: true,
                  title: actionToastContentData.title,
                  description: actionToastContentData.description,
                  type: MultiToastType.SUCCESS,
                })
              );
            }}
          >
            <img src={SHARED_SVGS.CopyIcon} alt="" />
          </span>
        </div>
        {actionToastData.visibility && (
          <MultiToast
            toastsInfoList={[
              {
                open: actionToastData.visibility,
                onClose: () => dispatch(updateActionToastDataVisibility(false)),
                toastType: actionToastData.type,
                title: actionToastData.title,
                description: actionToastData.description,
                showButton: false,
              },
            ]}
          />
        )}
      </div>
    );
  };

  return (
    <Modal
      show={open}
      fullscreen
      centered
      style={{
        ...globalStyles.modalBackdrop,
      }}
    >
      <div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flex1,
            ...globalStyles.flexColumn,
            ...globalStyles.posAbsolute,
            ...globalStyles.posBottom0,
            ...globalStyles.posTop0,
            ...globalStyles.posRight0,
            ...globalStyles.p32,
            left: window.innerWidth * 0.25,
            background: theme.primary,
            zIndex: -1,
          }}
        >
          <AddChannelMembersModalContent
            onClose={onClose}
            isNewChannel={isNewChannel}
            shareModal={ShareModal}
            setSkipModal={setSkipModal}
            tabSelection={tabSelection}
          />
        </div>
        <SkipModal
          open={skipModal}
          onClose={() => {
            setSkipModal(false);
            onClose();
          }}
          onCancel={() => {
            setSkipModal(false);
          }}
        />
      </div>
    </Modal>
  );
};

export default AddChannelMembers;
