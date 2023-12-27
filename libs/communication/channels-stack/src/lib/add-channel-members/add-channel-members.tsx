import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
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

/* eslint-disable-next-line */
export interface AddChannelMembersProps {
  open: boolean;
  onClose: () => void;
}

const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  { value: 'teamMembers', label: 'Add Team Members' },
];

export const AddChannelMembers: React.FC<AddChannelMembersProps> = ({
  open,
  onClose,
}) => {
  const { theme } = useContext(ThemeContext);

  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));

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
        }}
      >
        <AddChannelMembersHeader onClose={onClose} />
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
            }}
          >
            <CustomHeader
              left={['other']}
              right={['search', 'filter', 'share']}
              iconSize={24}
              search={{}}
              filter={{}}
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
    </Modal>
  );
};

const AddChannelMembersHeader: React.FC<Partial<AddChannelMembersProps>> = ({
  onClose,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        ...globalStyles.mB12,
      }}
    >
      <div>
        <div
          style={{
            ...theme.fontConfig.bold,
            fontSize: 20,
            color: theme.text.primary,
          }}
        >
          Add Customers to Channel
        </div>
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: colors.gray.primary,
          }}
        >
          Updates / Divisions / Skin Care
        </div>
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <div
          style={{
            border: `1px solid ${theme.secondary}`,
            borderRadius: 74,
            ...globalStyles.pT6,
            ...globalStyles.pB6,
            ...globalStyles.pL20,
            ...globalStyles.pR20,
            ...globalStyles.mR12,
          }}
        >
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 14,
              color: theme.secondary,
            }}
          >
            Skip
          </span>
        </div>
        <div onClick={onClose}>
          <CustomSvg
            svg={SHARED_SVGS.CloseIcon}
            colors={{ fill: theme.closeIcon }}
          />
        </div>
      </div>
    </div>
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
