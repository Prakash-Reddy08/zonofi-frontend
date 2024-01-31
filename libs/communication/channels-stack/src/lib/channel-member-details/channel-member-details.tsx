import * as React from 'react';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import {
  Channel,
  ListInputItemOptions,
  dispatch,
  getConfigByTableKey,
  getSearchKey,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import ChannelDetailsMembersTable from '../channel-details-members-table/channel-details-members-table';

export interface IChannelMemberDetailsProps {
  channelData: Channel;
  onOpenAddChannelMembers: (val: string) => void;
}

export default function ChannelMemberDetails(
  props: IChannelMemberDetailsProps
) {
  const { channelData } = props;
  const [selectedType, setSelectedType] = React.useState<number>(0);
  const searchTerm = useAppSelector(getSearchKey);
  const [filteredData, setFilteredData] = React.useState<Channel>(channelData);

  const { theme } = React.useContext(ThemeContext);

  const customersConfig = useAppSelector(
    getConfigByTableKey('commsDetailsCustomers')
  );
  const teamConfig = useAppSelector(
    getConfigByTableKey('commsDetailsTeamMembers')
  );

  const { customers, teamMembers } = channelData?.channelMembers || {};

  const tabs =
    channelData?.type === 'principal'
      ? [`${teamMembers?.length || ''} Team Members`]
      : [
          `${customers?.length || ''} Customers`,
          `${teamMembers?.length || ''} Team Members`,
        ];

  React.useEffect(() => {
    return () => {
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  React.useEffect(() => {
    if (searchTerm && searchTerm?.length > 1) {
      if (selectedType === 0) {
        const filteredCustomers = customers
          ? customers?.filter(
              (x) =>
                (x?.companyName &&
                  x?.companyName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase().replace(' ', ''))) ||
                (x?.distributorCode &&
                  x?.distributorCode
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase().replace(' ', '')))
            )
          : [];
        const data = {
          ...channelData,
          channelMembers: {
            teamMembers: teamMembers ?? [],
            customers: filteredCustomers,
          },
        };
        setFilteredData(data);
      } else {
        const filteredTeamMembers = teamMembers
          ? teamMembers?.filter(
              (x) =>
                (x?.employeeName &&
                  x?.employeeName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase().replace(' ', ''))) ||
                (x?.mobile &&
                  x?.mobile
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase().replace(' ', '')))
            )
          : [];
        const data = {
          ...channelData,
          channelMembers: {
            teamMembers: filteredTeamMembers,
            customers: customers ?? [],
          },
        };
        setFilteredData(data);
      }
    } else {
      setFilteredData(channelData);
    }
  }, [searchTerm, channelData]);

  const customHeaderRightList: HeaderFeatures[] = [
    'search',
    'filter',
    'share',
    'break',
  ];

  if (channelData?.role === 'ADMIN' || channelData?.role === 'CUSTOMERADMIN') {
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
        {selectedType === 0 ? 'Customers' : 'Team Members'}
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
                placeholderText:
                  selectedType === 0
                    ? 'Search by Customer Name, Customer Code'
                    : 'Search by Name, and Mobile Number',
              }}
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
              addMembersContent={{
                entity:
                  selectedType === 0
                    ? 'Add/Modify Customers'
                    : 'Add/Modify Team',
                onClick: () => {
                  props.onOpenAddChannelMembers(
                    selectedType === 0 ? 'customers' : 'teamMembers'
                  );
                },
              }}
              extraJSXElements={tabs.map((item, index) => (
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontSize: 14,
                    color: '#808285',
                    paddingLeft: 30,
                    paddingRight: 30,
                    ...(selectedType === index && {
                      borderBottom: '2px solid #4481B4',
                      color: '#4481B4',
                    }),
                    cursor: 'pointer',
                    minHeight: 30,
                    maxHeight: 30,
                    marginTop: 5,
                    marginBottom: -5,
                  }}
                  onClick={() => setSelectedType(index)}
                >
                  {item}
                </div>
              ))}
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
              channelData={filteredData}
              type={selectedType}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
