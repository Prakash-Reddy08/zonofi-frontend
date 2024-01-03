import {
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  RadioButton,
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Modal } from 'react-bootstrap';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { AddChannelMembersHeader } from '../add-channel-members-header/add-channel-members-header';
import { SkipModal } from '../skip-modal/skip-modal';

/* eslint-disable-next-line */
export interface AddChannelMembersProps {
  open: boolean;
  onClose: () => void;
  isNewChannel?: boolean;
}

const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  { value: 'teamMembers', label: 'Add Team Members' },
];

export const AddChannelMembers: React.FC<AddChannelMembersProps> = ({
  open,
  onClose,
  isNewChannel = false,
}) => {
  const { theme } = useContext(ThemeContext);

  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const [skipModal, setSkipModal] = React.useState<boolean>(false);
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [fetchCfa] = useLazyGetAllLocationsQuery();

  React.useEffect(() => {
    fetchDivisions({ workspaceId, dispatchFilter: true });
    fetchCfa({ workspaceId });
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
        <AddChannelMembersHeader
          onClose={onClose}
          isNewChannel={isNewChannel}
          openSkipModal={() => {
            setSkipModal(true);
          }}
        />
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flex1,
            ...globalStyles.flexColumn,
            borderRadius: 4,
            border: '1px solid #DFE0E0',
            overflow: 'scroll',
          }}
        >
          <div
            style={{
              ...globalStyles.pL16,
              ...globalStyles.pR16,
              ...globalStyles.pT4,
              ...globalStyles.pB4,
              zIndex: 100,
            }}
          >
            <CustomHeader
              left={['other']}
              right={['search', 'filter', 'share']}
              iconSize={24}
              search={{}}
              filter={
                selectedType === 'customers'
                  ? {
                      listInputItemOptions: [
                        ListInputItemOptions.divisions,
                        ListInputItemOptions.cfa,
                      ],
                    }
                  : undefined
              }
              share={<ShareModal />}
              extraJSXElements={[
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  {OPTIONS.map(({ value, label }) => (
                    <div style={{ ...globalStyles.pR12 }}>
                      <RadioButton
                        text={label}
                        isSelected={selectedType === value}
                        onPress={() => setSelectedType(value)}
                      />
                    </div>
                  ))}
                </div>,
              ]}
            />
            <AppliedSmartFilterView />
          </div>
          <AddChannelMembersTable
            // @ts-ignore
            columnConfig={
              selectedType === 'customers' ? customersConfig : teamConfig
            }
            type={selectedType}
          />
        </div>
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

const ShareModal: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme.primary,
        border: '1px solid #C9CCD680',
        borderRadius: 4,
        padding: 24,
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
          https://pharmconnect.com/VyrwakAe
        </span>
        <span>
          <img src={SHARED_SVGS.CopyIcon} alt="" />
        </span>
      </div>
    </div>
  );
};

export default AddChannelMembers;
