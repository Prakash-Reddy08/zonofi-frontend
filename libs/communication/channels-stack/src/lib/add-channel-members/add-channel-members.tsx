import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Modal } from 'react-bootstrap';
import { AddChannelMembersModalContent } from '../add-channel-members-modal-content/add-channel-members-modal-content';
import { SkipModal } from '../skip-modal/skip-modal';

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

  const { theme } = useContext(ThemeContext);

  React.useEffect(() => {
    fetchDivisions({ workspaceId, dispatchFilter: true });
    // fetchCfa({ workspaceId });
  }, [workspaceId]);

  return (
    <Modal
      show={open}
      fullscreen
      centered
      style={{
        ...globalStyles.modalBackdrop,
      }}
    >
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
    </Modal>
  );
};

export default AddChannelMembers;
