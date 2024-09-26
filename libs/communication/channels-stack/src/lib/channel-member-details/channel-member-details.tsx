import * as React from 'react';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  ChannelTypeEnum,
  ChannelCustomer,
  ChannelTeamMember,
  dispatch,
  getConfigByTableKey,
  getCurrentChannel,
  getSearchKey,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import ChannelDetailsMembersTable from '../channel-details-members-table/channel-details-members-table';

interface Tab {
  title: string;
  tabText: string;
  tableConfig?: Record<string, ColumnConfig>;
  addMoreText: string;
  addMoreFunction: () => void;
  searchPlaceholder: string;
  filter?: {
    listInputItemOptions?: ListInputItemOptions[];
  };
}

type Tabs = Record<string, Tab>;

export interface IChannelMemberDetailsProps {
  onOpenAddChannelMembers: (val: string) => void;
}

export default function ChannelMemberDetails(
  props: IChannelMemberDetailsProps
) {
  const { onOpenAddChannelMembers } = props;
  const channelData = useAppSelector(getCurrentChannel);
  const [selectedTab, setSelectedTab] = React.useState<string>('customer');
  const searchTerm = useAppSelector(getSearchKey);
  const [filteredCustomers, setFilteredCustomers] = React.useState<
    ChannelCustomer[]
  >([]);
  const [filteredTeamMembers, setFilteredTeamMembers] = React.useState<
    ChannelTeamMember[]
  >([]);
  const { theme } = React.useContext(ThemeContext);

  const customersListConfig = useAppSelector(
    getConfigByTableKey('commsDetailsCustomers')
  );
  const { action, ...restCustomerColumns } = customersListConfig || {};
  const customersConfig = React.useMemo(() => {
    if (channelData?.channelSubType === ChannelTypeEnum.ISSUETHREAD) {
      return restCustomerColumns;
    }
    return customersListConfig;
  }, [channelData]);

  const teamsTableConfig = useAppSelector(
    getConfigByTableKey('commsDetailsTeamMembers')
  );

  const { roleInThread, ...restTeamColumns } = teamsTableConfig || {};

  const teamConfig = React.useMemo(() => {
    if (channelData?.channelSubType === ChannelTypeEnum.ISSUETHREAD) {
      return teamsTableConfig;
    }
    return restTeamColumns;
  }, []);

  const { customers, teamMembers } = channelData || {};

  const searchCustomer: (x: ChannelCustomer) => boolean = (x) =>
    (x?.companyName
      ?.toLowerCase()
      ?.includes(searchTerm?.toLowerCase()?.replace(/\s/g, '') || '') ??
      false) ||
    (x?.distributorCode
      ?.toLowerCase()
      ?.includes(searchTerm?.toLowerCase()?.replace(/\s/g, '') || '') ??
      false);

  const searchTeamMember: (x: ChannelTeamMember) => boolean = (x) =>
    (x?.employeeName
      ?.toLowerCase()
      ?.includes(searchTerm?.toLowerCase()?.replace(/\s/g, '') || '') ??
      false) ||
    (x?.mobile
      ?.toLowerCase()
      ?.includes(searchTerm?.toLowerCase()?.replace(/\s/g, '') || '') ??
      false);

  const allTabs: Tabs = React.useMemo(
    () => ({
      customer: {
        title: 'Customers',
        tabText: `${customers?.length || ''} Customers`,
        tableConfig: customersConfig,
        addMoreText: 'Add/Modify Customers',
        addMoreFunction: () => onOpenAddChannelMembers('customers'),
        searchPlaceholder: 'Search by Customer Name, Customer Code',
        filter: {
          listInputItemOptions: [
            ListInputItemOptions.divisions,
            ListInputItemOptions.cfa,
          ],
        },
      },
      teamMember: {
        title: 'Team Members',
        tabText: `${teamMembers?.length || ''} Team Members`,
        tableConfig: teamConfig,
        addMoreText: 'Add/Modify Team',
        addMoreFunction: () => onOpenAddChannelMembers('teamMembers'),
        searchPlaceholder: 'Search by Name, and Mobile Number',
      },
    }),
    [customers, teamMembers]
  );

  const requiredTabs = React.useMemo(() => {
    const tabs =
      channelData?.type === ChannelTypeEnum.PRINCIPAL
        ? ['teamMember']
        : ['customer', 'teamMember'];
    setSelectedTab(tabs[0]);
    return Object.fromEntries(
      Object.entries(allTabs).filter(([key]) => tabs.includes(key))
    );
  }, [allTabs, channelData?.type]);

  React.useEffect(() => {
    return () => {
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  React.useEffect(() => {
    if (searchTerm && searchTerm?.length > 1) {
      if (selectedTab === 'customer') {
        const filteredData = customers?.filter((x) => searchCustomer(x));
        setFilteredCustomers(filteredData as ChannelCustomer[]);
        setFilteredTeamMembers(teamMembers || []);
      } else {
        const filteredData = teamMembers?.filter((x) => searchTeamMember(x));
        setFilteredCustomers(customers || []);
        setFilteredTeamMembers(filteredData as ChannelTeamMember[]);
      }
    }
    setFilteredCustomers(customers || []);
    setFilteredTeamMembers(teamMembers || []);
  }, [searchTerm, customers, teamMembers]);

  const customHeaderRightList: HeaderFeatures[] = [
    'search',
    'filter',
    'share',
    'break',
  ];

  if (
    channelData?.channelRole === 'ADMIN' ||
    channelData?.channelRole === 'CUSTOMERADMIN'
  ) {
    customHeaderRightList.push('add-members');
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: '100%',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.bold,
          fontSize: 20,
          marginBottom: 4,
        }}
      >
        {requiredTabs[selectedTab]?.title}
      </div>
      <div
        style={{
          ...theme.fontConfig.regular,
          fontSize: 12,
          marginBottom: 32,
          color: '#808285',
        }}
      >
        Here’s a list of participants in the channel. Add and manage from here!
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
              right={customHeaderRightList}
              iconSize={24}
              search={{
                placeholderText: requiredTabs[selectedTab]?.searchPlaceholder,
              }}
              filter={requiredTabs[selectedTab]?.filter}
              addMembersContent={
                channelData.type.includes('TH') && selectedTab === 'customer'
                  ? undefined
                  : {
                      entity: requiredTabs[selectedTab]?.addMoreText,
                      onClick: requiredTabs[selectedTab]?.addMoreFunction,
                    }
              }
              extraJSXElements={Object.entries(requiredTabs).map(
                ([key, value]) => (
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: 14,
                      color: '#808285',
                      paddingLeft: 30,
                      paddingRight: 30,
                      ...(selectedTab === key && {
                        borderBottom: '2px solid #4481B4',
                        color: '#4481B4',
                      }),
                      cursor: 'pointer',
                      minHeight: 30,
                      maxHeight: 30,
                      marginTop: 5,
                      marginBottom: -5,
                    }}
                    onClick={() => setSelectedTab(key)}
                  >
                    {value.tabText}
                  </div>
                )
              )}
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
              columnConfig={requiredTabs[selectedTab]?.tableConfig}
              type={selectedTab}
              customers={filteredCustomers}
              teamMembers={filteredTeamMembers}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
