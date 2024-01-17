import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { RadioButton, ThemeContext, globalStyles } from '@zonofi/shared';
import * as React from 'react';
import { AddChannelMembersHeader } from '../add-channel-members-header/add-channel-members-header';
import { ShareModal } from '@zonofi/seller-components';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';
import { SkipModal } from '../skip-modal/skip-modal';

export interface IAddChannelMembersModalContentProps {
  onClose: () => void;
  isNewChannel: boolean;
  shareModal?: React.FC;
  setSkipModal: (val: any) => void;
  tabSelection?: string;
}
const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  { value: 'teamMembers', label: 'Add Team Members' },
];

export const AddChannelMembersModalContent = (
  props: IAddChannelMembersModalContentProps
) => {
  const { theme } = React.useContext(ThemeContext);

  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));


  React.useEffect(() => {
    if (props.tabSelection) {
      setSelectedType(props.tabSelection);
    }
  }, [props.tabSelection]);
  return (
    <>
      <AddChannelMembersHeader
        onClose={props.onClose}
        isNewChannel={props.isNewChannel}
        openSkipModal={() => {
          props.setSkipModal(true);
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
            share={props.shareModal ? <props.shareModal /> : <></>}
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
    </>
  );
};
