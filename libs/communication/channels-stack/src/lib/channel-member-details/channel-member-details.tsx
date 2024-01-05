import * as React from 'react';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import {
  AllInclusiveTable,
  RadioButton,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { AddChannelMembersModalContent } from '../add-channel-members-modal-content/add-channel-members-modal-content';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';
import ChannelDetailsMembersTable from '../channel-details-members-table/channel-details-members-table';
import { Tab, Tabs } from '@mui/material';

export interface IChannelMemberDetailsProps {
  closeDetailsDrawer: () => void;
  channelData: any;
}
const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  { value: 'teamMembers', label: 'Add Team Members' },
];

export default function ChannelMemberDetails(
  props: IChannelMemberDetailsProps
) {
  const [channelName, setChannelName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [selectedType, setSelectedType] = React.useState<number>(0);

  const validationError = false;
  const { theme } = React.useContext(ThemeContext);

  const customersConfig = useAppSelector(
    getConfigByTableKey('commsDetailsCustomers')
  );
  const teamConfig = useAppSelector(
    getConfigByTableKey('commsDetailsTeamMembers')
  );
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        paddingTop: 42,
        paddingLeft: 35,
        width: '90%',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          ...theme.fontConfig.bold,
          fontSize: 20,
          marginBottom: 32,
          width: '100%',
        }}
      >
        <div>Customers</div>
        <div
          onClick={() => props.closeDetailsDrawer()}
          style={{ cursor: 'pointer' }}
        >
          {' '}
          <img src={SHARED_SVGS.CrossIcon} />{' '}
        </div>
      </div>
      <div style={{ height: '80vh', width: '100%' }}>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flex1,
            ...globalStyles.flexColumn,
            ...globalStyles.width100,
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
                selectedType === 0
                  ? {
                      listInputItemOptions: [
                        ListInputItemOptions.divisions,
                        ListInputItemOptions.cfa,
                      ],
                    }
                  : undefined
              }
              extraJSXElements={[
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <Tabs
                    value={selectedType}
                    onChange={(e, val) => {
                      setSelectedType(val);
                    }}
                    aria-label="basic tabs example"
                  >
                    <Tab
                      label={
                        <div style={{ ...theme.fontConfig.bold, fontSize: 14 }}>
                          Customers
                        </div>
                      }
                    />
                    <Tab
                      label={
                        <div style={{ ...theme.fontConfig.bold, fontSize: 14 }}>
                          Team Members
                        </div>
                      }
                    />
                  </Tabs>
                </div>,
              ]}
            />
            <AppliedSmartFilterView />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              height: '75vh',
              width: '100%',
            }}
          >
            <ChannelDetailsMembersTable
              //@ts-ignore
              columnConfig={selectedType === 0 ? customersConfig : teamConfig}
              channelData={props.channelData}
              type={selectedType}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
