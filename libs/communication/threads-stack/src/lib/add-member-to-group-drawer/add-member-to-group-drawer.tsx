import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  AvatarSizeVariants,
  DrawerWrapperNew,
  ZoAvatar,
  ZoButton,
} from '@zonofi/zo-components';
import React, { useMemo } from 'react';
import './add-member-to-group-drawer.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { useAddMemberToGroupDrawer } from './hooks/use-add-member-to-group-drawer';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { teamMembersConfig } from './hooks/configs/team-member-config';
import { customerConfig } from './hooks/configs/customers-config';
import {
  CustomerData,
  dispatch,
  updateSelectedCustomerDetails,
  TeamMember,
  getCurrentChannel,
  useAppSelector,
  updateChatActionDrawer,
  getChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { DrawerVariant } from './hooks/interface';
import { ChatActionType } from '@zonofi/common';

interface AddMemberToGroupDrawerProps {
  addCustomersToRedux?: boolean;
  drawerVariant?: DrawerVariant;
  groupCustomers?: any[];
  groupTeamMembers?: any[];
  headerText?: string;
  multiSelect?: boolean;
  onClose: () => void;
  onAddCustomers?: (members: any[]) => void;
  onAddMembers?: (members: any[]) => void;
  open: boolean;
  resetDrawerState: boolean;
}

export const AddMemberToGroupDrawer: React.FC<AddMemberToGroupDrawerProps> = ({
  addCustomersToRedux = false,
  drawerVariant = 'teamMembers',
  groupCustomers = [],
  groupTeamMembers = [],
  headerText = 'Add Team Member to Group',
  multiSelect = true,
  onAddCustomers,
  onAddMembers,
  onClose,
  open,
  resetDrawerState,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const {
    clearPageSelection,
    clearSelection,
    currentSelected,
    currentVariant,
    data,
    getSelectedObjects,
    isLoading,
    lastPage,
    onSearchKeyEnter,
    pageNo,
    pageSize,
    recordRange,
    selected,
    selectedTab,
    setPageNo,
    setPageSize,
    setSelected,
    setSelectedTab,
    tabs,
    toggleSelect,
    totalCustomersSelected,
    totalTeamMembersSelected,
  } = useAddMemberToGroupDrawer({
    drawerOpen: open,
    drawerVariant: drawerVariant,
    groupCustomers,
    groupTeamMembers,
    multiSelect,
    resetDrawerState,
  });

  const suggestedCustomers = useMemo(() => {
    if (!currentChannel?.customers || currentVariant !== 'customers') {
      return [];
    }
    // Transform ChannelCustomer to CustomerData format
    return currentChannel.customers.map((customer) => ({
      id: customer.inviteId,
      name: customer.name || '',
      mobile: customer.phone || '',
      distributorCode: customer.distributorCode || '',
      isActive: 1,
      _isSuggested: true, // Flag to identify suggested customers
    })) as any[];
  }, [currentChannel?.customers, currentVariant]);

  const selectAllInPage = () => {
    const customerIdsInPage = data
      .filter((item) => item?.isActive === 1)
      .map((item) => item.id);

    const teamMemberIdsInPage = data.map((item) => item.id);

    setSelected((prev) => ({
      ...prev,
      [currentVariant]: {
        ...prev[currentVariant],
        [pageNo]:
          currentVariant === 'teamMembers'
            ? teamMemberIdsInPage
            : customerIdsInPage,
      },
    }));
  };

  const checkboxData = {
    checkboxIcon: (() => {
      if (!multiSelect) return '';
      if (currentSelected?.length === data?.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      } else if (currentSelected?.length === 0) {
        return SHARED_SVGS.UncheckedBox;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      if (!multiSelect) return;
      currentSelected?.length === data?.length
        ? clearPageSelection()
        : selectAllInPage();
    },
  };

  const teamMemberColumns = useReactTableCell(
    teamMembersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const customerColumns = useReactTableCell(
    customerConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const columns = useMemo(
    () =>
      currentVariant === 'teamMembers' ? teamMemberColumns : customerColumns,
    [currentVariant, teamMemberColumns, customerColumns]
  );

  const getColumnData = () => {
    // Combine suggested customers with regular data, with suggested customers at the top
    const allData =
      currentVariant === 'customers'
        ? [
            ...suggestedCustomers,
            ...data.filter(
              (item) =>
                !suggestedCustomers.some(
                  (suggested) => suggested.id === item.id
                )
            ),
          ]
        : data;

    return allData.map((item) => {
      const isSelected = currentSelected.includes(item.id);
      const isSuggested = (item as any)._isSuggested;

      if (currentVariant === 'teamMembers') {
        const teamItem = item as TeamMember;

        return {
          teamMember: {
            title: (
              <div className="team-member-container">
                <ZoAvatar
                  title={
                    typeof teamItem.name === 'string'
                      ? teamItem.name
                      : 'Default Title'
                  }
                  shape="round"
                  variant={AvatarSizeVariants.LARGE}
                />
                <div className="team-member-container-right primary-font-regular">
                  <span>{teamItem.name}</span>
                  <span>{`+${teamItem.mobile}`}</span>
                </div>
              </div>
            ),
            image: (
              <img
                src={
                  isSelected
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.UncheckedBox
                }
                alt=""
                width={16}
                height={16}
                onClick={() => toggleSelect(item.id)}
                className="team-member-checkbox"
              />
            ),
          },
          role: (
            <span className="team-member-role">
              {teamItem.teamMemberRole?.[0]?.title}
            </span>
          ),
          type: teamItem.userType ?? '-',
        };
      }

      const customerItem = item as CustomerData;
      const isActiveCustomer = customerItem.isActive === 1;

      return {
        customer: {
          title: (
            <div className="team-member-container primary-font-regular">
              <ZoAvatar
                title={
                  typeof customerItem.name === 'string'
                    ? customerItem.name
                    : 'Default Title'
                }
                shape="round"
                variant={AvatarSizeVariants.LARGE}
              />
              <div className="team-member-container-right primary-font-regular">
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span>{customerItem.name}</span>
                  {isSuggested && (
                    <span
                      style={{
                        fontSize: '10px',
                        color: '#1890ff',
                        backgroundColor: '#e6f7ff',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontWeight: 500,
                      }}
                    >
                      Suggested
                    </span>
                  )}
                </div>
              </div>
            </div>
          ),
          image: (
            <img
              src={
                isActiveCustomer
                  ? isSelected
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.UncheckedBox
                  : SHARED_SVGS.CheckBoxDisable
              }
              alt=""
              width={16}
              height={16}
              onClick={() => {
                if (isActiveCustomer) toggleSelect(item.id);
              }}
              className="team-member-checkbox"
            />
          ),
        },
        customerCode: customerItem.distributorCode || '-',
        mobileNumber: customerItem.mobile || '-',
      };
    });
  };

  return (
    <DrawerWrapperNew
      width="45%"
      open={open}
      onClose={onClose}
      variant="default"
    >
      <div className="add-member-to-group-drawer">
        <div className="add-member-to-group-drawer-header">
          <span className="add-member-to-group-drawer-header-text primary-font-semibold">
            {headerText}
          </span>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="add-member-to-group-drawer-header-icon"
            onClick={onClose}
          />
        </div>
        <div className="add-member-to-group-drawer-body">
          <div className="table-custom-header">
            <CustomHeader
              left={drawerVariant === 'both' ? ['tabs'] : ['heading']}
              right={['search', 'break', 'pagination']}
              heading={{
                text:
                  drawerVariant === 'teamMembers'
                    ? 'Team Members'
                    : 'Customers',
                fontSize: 14,
              }}
              pagination={{
                startRecord: recordRange[currentVariant].startRecord,
                endRecord: recordRange[currentVariant].endRecord,
                lastPage:
                  lastPage ||
                  Math.ceil(
                    recordRange[currentVariant].totalRecords / pageSize
                  ),
                pageNo: pageNo,
                setPageNo: setPageNo,
                totalRecords: recordRange[currentVariant].totalRecords,
                pageSize: pageSize,
                setPageSize: setPageSize,
              }}
              tabs={{
                setSelectedTab: setSelectedTab,
                selectedTab: selectedTab,
                tabContent: tabs,
              }}
              search={{
                placeholderText:
                  currentVariant === 'teamMembers'
                    ? 'Search Team Members'
                    : 'Search Customers',
                handleKeyEnter: onSearchKeyEnter,
              }}
            />
          </div>
          <div className="members-table">
            {isLoading ? (
              <TableSkeleton columnCount={3} />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getColumnData()}
                wrapperClassName={'fixActionColumn custom-table'}
                overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                }}
              />
            )}
          </div>
        </div>
        <div className="add-member-to-group-drawer-footer">
          <div className="add-member-to-group-drawer-footer-left">
            <span className="member-count-text primary-font-regular">
              {totalCustomersSelected + totalTeamMembersSelected} Selected
            </span>
            <span
              className="clear-selection-text-btn primary-font-regular"
              onClick={clearSelection}
            >
              Clear Selection
            </span>
          </div>
          <div className="add-member-to-group-drawer-footer-right">
            <ZoButton onClick={onClose} label="Cancel" className="cancel-btn" />
            <ZoButton
              onClick={() => {
                const selectedMembers = getSelectedObjects().teamMembers.map(
                  (member) => ({
                    id: member.id,
                    name: member.name,
                    mobile: member.mobile,
                    title: member.teamMemberRole?.[0]?.title || '',
                    userType: member.userType,
                  })
                );
                onAddMembers?.(selectedMembers || []);

                // Get selected customers from pageData
                const selectedCustomersFromData =
                  getSelectedObjects().customers.map((customer) => ({
                    id: customer.id,
                    name: customer.name,
                    mobile: customer.mobile,
                  }));

                // Get all selected customer IDs from all pages
                const allSelectedCustomerIds = new Set<string>();
                Object.values(selected.customers).forEach(
                  (pageIds: string[]) => {
                    pageIds.forEach((id) => allSelectedCustomerIds.add(id));
                  }
                );

                // Get selected suggested customers
                const selectedSuggestedCustomers = suggestedCustomers
                  .filter((customer) => allSelectedCustomerIds.has(customer.id))
                  .map((customer) => ({
                    id: customer.id,
                    name: customer.name,
                    mobile: customer.mobile,
                  }));

                // Combine both, avoiding duplicates
                const allSelectedCustomers = [
                  ...selectedCustomersFromData,
                  ...selectedSuggestedCustomers.filter(
                    (suggested) =>
                      !selectedCustomersFromData.some(
                        (selected) => selected.id === suggested.id
                      )
                  ),
                ];

                console.log(
                  'allSelectedCustomers',
                  allSelectedCustomers,
                  suggestedCustomers
                );

                onAddCustomers?.(allSelectedCustomers || []);
                if (addCustomersToRedux) {
                  dispatch(
                    updateChatActionDrawer({
                      ...actionDrawer,
                      customerId: allSelectedCustomers[0]?.id,
                      openCustomerSelectionDrawer: false,
                      open: true,
                      type: ChatActionType.CREATE_ORDER,
                    })
                  );
                  dispatch(
                    updateSelectedCustomerDetails({
                      id: allSelectedCustomers[0]?.id,
                      name: allSelectedCustomers[0]?.name,
                    })
                  );
                }

                // onClose();
              }}
              label="Next"
              className="add-btn"
            />
          </div>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
