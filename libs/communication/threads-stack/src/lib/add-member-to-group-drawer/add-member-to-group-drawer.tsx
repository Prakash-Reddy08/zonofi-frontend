import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  AvatarSizeVariants,
  DrawerWrapperNew,
  ZoAvatar,
  ZoButton,
  GetString,
} from '@zonofi/zo-components';
import React, { useMemo } from 'react';
import './add-member-to-group-drawer.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { useAddMemberToGroupDrawer } from './hooks/use-add-member-to-group-drawer';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { teamMembersConfig } from './hooks/configs/team-member-config';
import { customerConfig } from './hooks/configs/customers-config';
import { existCustomerConfig } from './hooks/configs/exist-customers-config';
import {
  CustomerData,
  dispatch,
  updateSelectedCustomerDetails,
  TeamMember,
  getCurrentChannel,
  useAppSelector,
  updateChatActionDrawer,
  getChatActionDrawer,
  updateGuestDetails,
  getGuestDetails,
} from '@zonofi/seller-rtk-store';
import { DrawerVariant } from './hooks/interface';
import { ChatActionType, splitPhoneNumber } from '@zonofi/common';
import { existTeamMemberConfig } from './hooks/configs/exist-teamMember.config';

interface AddMemberToGroupDrawerProps {
  addCustomersToRedux?: boolean;
  buttonText?: string;
  dataForInternalHandler?: Record<string, any>;
  drawerVariant?: DrawerVariant;
  groupCustomers?: any[];
  groupTeamMembers?: any[];
  headerText?: string;
  hideFooter?: boolean;
  multiSelect?: boolean;
  onAddCustomers?: (members: any[]) => void;
  onAddMembers?: (members: any[]) => void;
  onClose: () => void;
  onConfirm?: (data: { teamMembers?: any[]; customers?: any[] }) => void;
  openAddMemberDrawer: {
    open: boolean;
    type: string;
  };
  openSalesTeamMemberDrawer?: (
    displayName: string,
    phoneNumber: string
  ) => void;
  resetOnClose?: boolean;
  resetTrigger?: number | string | boolean;
  useInternalHandler?: boolean;
  setUpdateGuestModal?: React.Dispatch<React.SetStateAction<boolean>>;
  addGuestCustomer?: () => void;
}

export const AddMemberToGroupDrawer: React.FC<AddMemberToGroupDrawerProps> = ({
  addCustomersToRedux = false,
  buttonText = 'Add',
  dataForInternalHandler,
  drawerVariant = 'teamMembers',
  groupCustomers = [],
  groupTeamMembers = [],
  headerText,
  hideFooter = false,
  multiSelect = true,
  onAddCustomers,
  onAddMembers,
  onClose,
  onConfirm,
  openAddMemberDrawer,
  resetOnClose = false,
  resetTrigger,
  useInternalHandler = false,
  setUpdateGuestModal,
  addGuestCustomer,
  openSalesTeamMemberDrawer,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const updatedGroupGuest = useAppSelector(getGuestDetails);
  const { type } = actionDrawer;

  const {
    clearPageSelection,
    clearSelection,
    currentVariant,
    data,
    isAdding,
    isLoading,
    lastPage,
    onAddClick,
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
    nonPlatformCustomerData,
  } = useAddMemberToGroupDrawer({
    closeDrawer: onClose,
    dataForInternalHandler: dataForInternalHandler,
    drawerOpen: openAddMemberDrawer?.open,
    drawerVariant: drawerVariant,
    groupCustomers,
    groupTeamMembers,
    multiSelect,
    resetDrawerState: resetOnClose && !openAddMemberDrawer?.open,
    resetTrigger,
  });

  const phoneData = splitPhoneNumber(
    nonPlatformCustomerData?.phoneNumber || ''
  );

  const selectActionButtonText = useMemo(() => {
    console.log(openAddMemberDrawer, 'return the openAddMember');
    if (openAddMemberDrawer?.type === 'edit') {
      return 'Update Contact';
    }
    switch (type) {
      case ChatActionType.CREATE_ORDER:
        return 'Select & Create Order';
      case ChatActionType.SEND_LEDGER:
        return 'Select & Send Ledger';
      case ChatActionType.SEND_INVOICES:
        return 'Select & Send Invoices';
      default:
        return 'Select & Add Customer';
    }
  }, [type, openAddMemberDrawer]);

  const suggestedCustomers = useMemo(() => {
    if (
      !currentChannel?.customers ||
      currentVariant !== 'customers' ||
      pageNo !== 1
    ) {
      return [];
    }

    const suggestedIds = currentChannel.customers.map((c) => c.inviteId);
    const hasSuggestedInCurrentData = data.some((item) =>
      suggestedIds.includes(item.id)
    );

    if (!hasSuggestedInCurrentData) {
      return [];
    }

    return currentChannel.customers.map((customer) => ({
      id: customer.inviteId,
      name: customer.name || '',
      mobile: customer.phone || '',
      distributorCode: customer.distributorCode || '',
      isActive: 1,
      _isSuggested: true,
    })) as unknown as CustomerData[];
  }, [currentChannel?.customers, currentVariant, pageNo, data]);

  const selectAllInPage = () => {
    const itemsToAdd =
      currentVariant === 'teamMembers'
        ? data
        : data.filter((item) => item?.isActive === 1);

    setSelected((prev) => {
      const currentList = prev[currentVariant];
      const existingIds = new Set(currentList.map((item) => item.id));
      const newItems = itemsToAdd.filter((item) => !existingIds.has(item.id));
      return {
        ...prev,
        [currentVariant]: [...currentList, ...newItems],
      };
    });
  };

  const allDataIncludingSuggested = useMemo(() => {
    return currentVariant === 'customers'
      ? [
          ...suggestedCustomers,
          ...data.filter(
            (item) =>
              !suggestedCustomers.some((suggested) => suggested.id === item.id)
          ),
        ]
      : data;
  }, [currentVariant, data, suggestedCustomers]);

  const selectableItemsOnPage = useMemo(() => {
    return currentVariant === 'customers'
      ? allDataIncludingSuggested.filter((item) => item?.isActive === 1)
      : allDataIncludingSuggested;
  }, [currentVariant, allDataIncludingSuggested]);

  const selectedItemsOnCurrentPage = useMemo(() => {
    const currentPageIds = new Set(
      allDataIncludingSuggested.map((item) => item.id)
    );
    return selected[currentVariant].filter((selected) =>
      currentPageIds.has(selected.id)
    );
  }, [currentVariant, selected, allDataIncludingSuggested]);

  const checkboxData = {
    checkboxIcon: (() => {
      if (!multiSelect) return '';
      if (selectedItemsOnCurrentPage.length === 0) {
        return SHARED_SVGS.UncheckedBox;
      } else if (
        selectedItemsOnCurrentPage.length === selectableItemsOnPage.length &&
        selectableItemsOnPage.length > 0
      ) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      if (!multiSelect) return;
      selectedItemsOnCurrentPage.length === selectableItemsOnPage.length
        ? clearPageSelection()
        : selectAllInPage();
    },
  };

  const teamMemberColumns = useReactTableCell(
    openAddMemberDrawer?.type !== 'edit'
      ? existTeamMemberConfig
      : teamMembersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const customerColumns = useReactTableCell(
    openAddMemberDrawer?.type !== 'edit' ? customerConfig : existCustomerConfig,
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

  const onAddMemberClick = (selectedState?: typeof selected) => {
    const selection = selectedState ?? selected;
    const selectedMembers: any[] = selection.teamMembers.map((member) => ({
      id: member.id,
      name: member.name,
      mobile: member.mobile,
      title: member.teamMemberRole?.[0]?.title || '',
      userType: member.userType,
    }));

    const selectedCustomersFromData = selection.customers.map((customer) => ({
      id: customer.id,
      name: customer.name,
      mobile: customer.mobile,
    }));

    const allSelectedCustomerIds = new Set<string>(
      selection.customers.map((c) => c.id)
    );

    const selectedSuggestedCustomers = suggestedCustomers
      .filter((customer) => allSelectedCustomerIds.has(customer.id))
      .map((customer) => ({
        id: customer.id,
        name: customer.name,
        mobile: customer.mobile,
      }));

    const allSelectedCustomers: any[] = [
      ...selectedCustomersFromData,
      ...selectedSuggestedCustomers.filter(
        (suggested) =>
          !selectedCustomersFromData.some(
            (selected) => selected.id === suggested.id
          )
      ),
    ];

    if (useInternalHandler) {
      onAddClick();
    }

    if (addCustomersToRedux) {
      dispatch(
        updateChatActionDrawer({
          ...actionDrawer,
          subType: 'addCustomerToGroup',
          customerId: allSelectedCustomers[0]?.id,
          openCustomerSelectionDrawer: false,
          open: true,
        })
      );
      dispatch(
        updateSelectedCustomerDetails({
          id: allSelectedCustomers[0]?.id,
          name: allSelectedCustomers[0]?.name,
        })
      );
    }

    if (onConfirm) {
      onConfirm({
        teamMembers: selectedMembers,
        customers: allSelectedCustomers,
      });
    }

    if (onAddMembers) {
      onAddMembers(selectedMembers);
    }

    if (onAddCustomers) {
      onAddCustomers(allSelectedCustomers);
    }
  };

  const getColumnData = () => {
    return allDataIncludingSuggested.map((item) => {
      const isSelected = selected[currentVariant].some(
        (selected) => selected.id === item.id
      );
      const isSuggested = '_isSuggested' in item && item._isSuggested === true;

      if (currentVariant === 'teamMembers') {
        const teamItem = item as TeamMember;

        return {
          teamMember: {
            title: (
              <div
                className={`team-member-container ${openAddMemberDrawer?.type === 'edit' ? 'edit-mode' : ''}`}
              >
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
            image:
              openAddMemberDrawer?.type === 'edit' ? (
                <></>
              ) : (
                <img
                  src={
                    isSelected
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.UncheckedBox
                  }
                  alt=""
                  width={16}
                  height={16}
                  onClick={() => toggleSelect(item)}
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
          action: (
            <div
              className="team-member-action"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                if (openAddMemberDrawer?.type === 'edit') {
                  dispatch(
                    updateGuestDetails({
                      inviteId: teamItem.id,
                      type: currentVariant,
                    })
                  );
                  setUpdateGuestModal && setUpdateGuestModal(true);

                  return;
                }
              }}
            >
              <GetString
                text={selectActionButtonText}
                fontStyle="semibold"
                fontSize="14px"
                fontColor="#32a7e8"
                style={{ cursor: 'pointer', pointerEvents: 'none' }}
              />
            </div>
          ),
        };
      }

      const customerItem = item as CustomerData;
      const isActiveCustomer = customerItem.isActive === 1;
      const physicalAddress = JSON.parse(customerItem.physicalAddress || '{}');
      const customerPhoneData = splitPhoneNumber(customerItem?.mobile || '');

      return {
        customerName: {
          title: (
            <div
              className={`team-member-container ${openAddMemberDrawer?.type === 'edit' ? 'edit-mode' : ''} primary-font-regular`}
            >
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
                  <span>
                    {customerItem?.companyName
                      ? customerItem?.companyName
                      : customerItem?.name}
                  </span>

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
                <div className="team-member-container-right-extra primary-font-regular">
                  <span>{customerItem?.name}</span>
                  <span>•</span>
                  <span>
                    {customerPhoneData.dialCode} {customerPhoneData.phone}
                  </span>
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
                if (isActiveCustomer) toggleSelect(item);
              }}
              className="team-member-checkbox"
            />
          ),
        },
        customer: (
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
              <div className="team-member-container-right-extra primary-font-regular">
                <span>{customerItem?.name}</span>
                <span>•</span>
                <span>{customerItem.mobile}</span>
              </div>
            </div>
          </div>
        ),
        // <img
        //   src={
        //     isActiveCustomer
        //       ? isSelected
        //         ? SHARED_SVGS.CheckBoxZonoBlue
        //         : SHARED_SVGS.UncheckedBox
        //       : SHARED_SVGS.CheckBoxDisable
        //   }
        //   alt=""
        //   width={16}
        //   height={16}
        //   onClick={() => {
        //     if (isActiveCustomer) toggleSelect(item);
        //   }}
        //   className="team-member-checkbox"
        // />

        customerCode: customerItem.distributorCode || '-',
        address: physicalAddress?.address1 ?? '-',
        action: (
          <div
            className="team-member-action"
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              if (openAddMemberDrawer?.type === 'edit') {
                console.log(customerItem, 'return the customerItem');
                dispatch(
                  updateGuestDetails({
                    inviteId: customerItem.id,
                    type: currentVariant,
                  })
                );
                setUpdateGuestModal && setUpdateGuestModal(true);

                return;
              }
              const currentList = selected[currentVariant];
              const existingIndex = currentList.findIndex(
                (x) => x.id === item.id
              );
              let newList;
              if (existingIndex !== -1) {
                newList = currentList;
              } else if (multiSelect) {
                newList = [...currentList, item];
              } else {
                newList = [item];
              }

              onAddMemberClick({
                ...selected,
                [currentVariant]: newList,
              });

              setSelected((prev) => ({
                ...prev,
                [currentVariant]: newList,
              }));
            }}
          >
            <GetString
              text={selectActionButtonText}
              fontStyle="semibold"
              fontSize="14px"
              fontColor="#32a7e8"
              style={{ cursor: 'pointer', pointerEvents: 'none' }}
            />
          </div>
        ),
      };
    });
  };

  return (
    <DrawerWrapperNew
      width="58%"
      open={openAddMemberDrawer?.open}
      onClose={() => {
        onClose();
        setPageNo(1);
      }}
      variant="default"
    >
      <div className="add-member-to-group-drawer">
        <div className="add-member-to-group-drawer-header">
          <span className="add-member-to-group-drawer-header-text primary-font-semibold">
            {headerText
              ? headerText
              : openAddMemberDrawer?.type === 'edit'
                ? 'Find & Update Guest'
                : selectedTab === 0
                  ? 'Add Team Members to the Group'
                  : 'Add Customers to the Group'}
          </span>
          {}
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="add-member-to-group-drawer-header-icon"
            onClick={() => {
              onClose();
              setPageNo(1);
            }}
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
                showEnterIcon: true,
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
        {!hideFooter && (
          <div className="add-member-to-group-drawer-footer">
            {openAddMemberDrawer?.type === 'edit' ? (
              <div className="add-member-to-group-drawer-footer-edit">
                <span className="add-member-to-group-drawer-footer-edit-title primary-font-regular">
                  Can't find a customer for given number for
                  {phoneData?.dialCode} {phoneData?.phone}? Add as new.
                </span>
                <ZoButton
                  onClick={() => {
                    console.log('currentVariant', currentVariant);
                    if (currentVariant === 'teamMembers') {
                      openSalesTeamMemberDrawer?.(
                        updatedGroupGuest?.name ?? '',
                        updatedGroupGuest?.mobile ?? ''
                      );
                    } else {
                      addGuestCustomer && addGuestCustomer();
                    }
                  }}
                  label={`Add a New ${currentVariant === 'teamMembers' ? 'TeamMember' : 'Customer'}`}
                />
              </div>
            ) : (
              <>
                <div className="add-member-to-group-drawer-footer-left">
                  <span className="member-count-text primary-font-regular">
                    {totalCustomersSelected + totalTeamMembersSelected} Selected
                  </span>
                  {totalCustomersSelected + totalTeamMembersSelected > 0 && (
                    <span
                      className="clear-selection-text-btn primary-font-regular"
                      onClick={clearSelection}
                    >
                      Clear Selection
                    </span>
                  )}
                </div>
                <div className="add-member-to-group-drawer-footer-right">
                  <ZoButton
                    onClick={onClose}
                    label="Cancel"
                    className="cancel-btn"
                  />
                  <ZoButton
                    onClick={() => onAddMemberClick(selected)}
                    label={drawerVariant === 'both' ? 'Add' : buttonText}
                    className="add-btn"
                    isLoading={useInternalHandler && isAdding}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </DrawerWrapperNew>
  );
};
