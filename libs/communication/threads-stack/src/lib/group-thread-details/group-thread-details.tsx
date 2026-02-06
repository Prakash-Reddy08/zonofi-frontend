import React from 'react';
import './group-thread-details.scss';
import {
  CustomSvg,
  NewSwitchTabs,
  SelectedTabEnum,
  SHARED_SVGS,
  Tooltip,
} from '@zonofi/shared';
import { useGroupThreadDetails } from './hooks/use-group-thread-details';
import { GroupMember } from './components/group-member/group-member';
import { Avatar } from '@zonofi/chats-web';
import { ChatSVGS } from '@zonofi/chats-common';
import {
  ChannelTypeEnum,
  dispatch,
  updateGuestDetails,
  GroupSubTypeEnum,
  updateNonPlatformCustomerData,
  updateNonPlatformTeamMemberData,
  updateOpenDrawer,
  updateTeamMemberDrawer,
  GroupTypeEnum,
  updateEditCustomersContact,
} from '@zonofi/seller-rtk-store';
import { UserType } from './hooks';
import { ZoAvatar, ZoButton } from '@zonofi/zo-components';
import {
  CustomerSelectionDropdown,
  SubtypeClassification,
  SubtypeConfirmationModal,
} from './components';
import { ThreadSummary } from '../thread-summary/thread-summary';
import { CustomerContactDrawer } from 'libs/seller/design-system/src/lib/customer-contact-drawer/customer-contact-drawer';

interface GroupThreadDetailsProps {
  onAddCustomer?: (
    id?: string,
    displayName?: string,
    phoneNumber?: string
  ) => void;
  onAddMembersClick?: (
    id?: string,
    displayName?: string,
    phoneNumber?: string
  ) => void;
  onClose?: (value: React.SetStateAction<boolean>) => void;
  onIdentifyPress: () => void;
  openSalesTeamMemberDrawer?: (
    displayName: string,
    phoneNumber: string
  ) => void;
  selectedTab: SelectedTabEnum;
  setOpenTabContent: (open: boolean) => void;
  setSelectedTab: (tab: SelectedTabEnum) => void;
  setOpenAddMembersDrawer?: (args: { open: boolean; type: string }) => void;
  setTagCustomerWarningData: ({
    open,
    content,
    isLoading,
    onConfirm,
  }: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  }) => void;
  setGroupCreationToast: (val: { display: boolean; message: string }) => void;
  tagCustomerWarningData: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  };
}

export const GroupThreadDetails: React.FC<GroupThreadDetailsProps> = ({
  onAddCustomer,
  onAddMembersClick,
  onClose,
  onIdentifyPress,
  openSalesTeamMemberDrawer,
  setOpenTabContent,
  selectedTab,
  setSelectedTab,
  setTagCustomerWarningData,
  setGroupCreationToast,
  setOpenAddMembersDrawer,
  tagCustomerWarningData,
}) => {
  const [selectedFilter, setSelectedFilter] = React.useState<'all' | UserType>(
    'all'
  );
  const {
    bottomListItems,
    channelId,
    channelSubtype,
    channelType,
    companyTeamMembers,
    confirmNonBusinessGroup,
    customers,
    description,
    groupName,
    isUpdating,
    nonPlatformMembers,
    contacts,
    onRemoveCustomerFromGroup,
    onDeleteContact,
    onUpdateChannelSubtype,
    openBusinessGroupConfirmation,
    profilePic,
    selectedCustomer,
    selectedDetailsTab,
    setChannelSubtype,
    setOpenBusinessGroupConfirmation,
    setSelectedCustomer,
    setSelectedDetailsTab,
    setShowSubtypeEdit,
    showSubtypeEdit,
    tabs,
    taggedCustomerId,
    teamMembers,
    topListItems,
    subTypeLabels,
    subTypeError,
    existenChannelSubType,
    openCustomerContactDrawer,
    setOpenCustomerContactDrawer,
  } = useGroupThreadDetails({
    selectedTab,
    setOpenTabContent,
    setSelectedTab,
    setTagCustomerWarningData,
    setGroupCreationToast,
    tagCustomerWarningData,
  });

  console.log('test :re-renders check');

  const MEMBER_MENU_OPTIONS = [
    {
      id: 'find-and-update-customer',
      title: 'Find & Update Customer',
      icon: SHARED_SVGS.SearchIconNew,
      onClick: (id?: string, displayName?: string, phoneNumber?: string) => {
        dispatch(
          updateGuestDetails({
            id,
            name: displayName,
            mobile: phoneNumber,
          })
        );
        dispatch(
          updateNonPlatformCustomerData({
            id: id,
            displayName: displayName,
            phoneNumber: phoneNumber,
          })
        );
        setOpenAddMembersDrawer &&
          setOpenAddMembersDrawer({
            open: true,
            type: 'edit',
          });
      },
      showFor: ['nonPlatform'],
    },
    {
      id: 'add-as-customer',
      title: 'Add as customer',
      icon: SHARED_SVGS.AddCustomerIcon,
      onClick: (id?: string, displayName?: string, phoneNumber?: string) => {
        dispatch(
          updateNonPlatformCustomerData({
            id: id,
            displayName: displayName,
            phoneNumber: phoneNumber,
          })
        );
        onAddCustomer?.(id, displayName, phoneNumber);
      },
      showFor: ['nonPlatform'],
    },
    {
      id: 'add-as-customer-contact',
      title: 'Add as Customer Contact',
      icon: SHARED_SVGS.AddCustomerIcon,
      onClick: (id?: string, displayName?: string, phoneNumber?: string) => {
        (dispatch(
          updateEditCustomersContact({
            id: id ?? '',
            mobile: phoneNumber ?? '',
            email: '',
            displayName: displayName ?? '',
            profileName: '',
            communicationPreferences: [],
          })
        ),
          setOpenCustomerContactDrawer({
            isOpen: true,
            status: 'edit',
          }));
      },
      showFor: ['nonPlatform'],
    },
    {
      id: 'add-as-team-member',
      title: 'Add as team member',
      icon: SHARED_SVGS.AddCircleBlackIcon,
      onClick: (id?: string, displayName?: string, phoneNumber?: string) => {
        dispatch(
          updateNonPlatformTeamMemberData({
            id: id,
            displayName: displayName,
            phoneNumber: phoneNumber,
          })
        );
        openSalesTeamMemberDrawer?.(displayName ?? '', phoneNumber ?? '');
      },
      showFor: ['nonPlatform'],
    },
    {
      id: 'remove-contact-group',
      title: 'Remove from group',
      titleColor: '#DD360C',
      icon: SHARED_SVGS.CircleMinusRedIcon,
      onClick: (id?: string, displayName?: string, phoneNumber?: string) => {
        setTagCustomerWarningData?.({
          open: true,
          content: `Are you sure you want to remove ${displayName} from this group?`,
          onConfirm: () => {
            if (id) {
              onDeleteContact(id);
            }
          },
        });
      },
      showFor: ['contact'],
    },
    {
      id: 'remove-from-group',
      title: 'Remove from group',
      titleColor: '#DD360C',
      icon: SHARED_SVGS.CircleMinusRedIcon,
      onClick: (id?: string, displayName?: string, phoneNumber?: string) => {
        setTagCustomerWarningData?.({
          open: true,
          content: `Are you sure you want to remove ${displayName} from this group?`,
          onConfirm: () => {
            onRemoveCustomerFromGroup(id || '');
          },
        });
      },
      showFor: ['customer', 'teamMember', 'companyTeamMember', 'nonPlatform'],
    },
  ];

  const sections = [
    {
      type: 'customer',
      items: customers,
      getUserType: () => 'customer' as const,
      mapProps: (c: any) => ({
        id: c.id || '',
        avatar: c.avatar || '',
        name: c.companyName || c.name || '',
        phone: c.phoneNumber || '',
      }),
    },
    {
      type: 'contact',
      items: contacts,
      getUserType: () => 'contact' as const,
      mapProps: (c: any) => ({
        id: c.id || '',
        avatar: c.avatar || '',
        name: c.displayName || c.profileName || '',
        phone: c.mobile || '',
      }),
    },
    {
      type: 'companyTeamMember',
      items: companyTeamMembers,
      getUserType: () => 'member' as const,
      mapProps: (m: any) => ({
        id: m.id || '',
        avatar: m.avatar || '',
        name: m.employeeName || '',
        phone: m.phoneNumber || '',
      }),
    },
    {
      type: 'teamMember',
      items: teamMembers,
      getUserType: (member: any) => {
        const raw = member?.userType;

        if (raw === 'M' || raw === 'Member') return 'member';
        if (raw === 'Sales' || raw === 's') return 'sales';
        if (raw === 'CFA') return 'cfa';

        return 'member';
      },
      mapProps: (m: any) => ({
        id: m.id || '',
        avatar: m.avatar || '',
        name: m.employeeName || '',
        phone: m.phoneNumber || '',
      }),
    },
    {
      type: 'nonPlatform',
      items: nonPlatformMembers,
      getUserType: () => 'guest',
      mapProps: (m: any) => ({
        id: m.id,
        avatar: m.avatar || '',
        name: m.displayName || m.phoneNumber,
        phone: m.displayName ? m.phoneNumber || '' : '',
      }),
    },
  ];

  const totalCount = sections.reduce(
    (acc, section) => acc + section.items.length,
    0
  );

  return (
    <div className="group-thread-details">
      <div
        className="group-thread-details-header"
        style={{
          paddingBottom:
            existenChannelSubType === GroupSubTypeEnum.CUST ? 0 : 14,
        }}
      >
        {existenChannelSubType === GroupSubTypeEnum.CUST ? (
          <div className="group-thread-details-header-tabs">
            {tabs.map((tab, index) => (
              <div
                className="header-tab"
                style={{
                  borderBottom:
                    selectedDetailsTab === index
                      ? '3px solid #32a7e8'
                      : '3px solid transparent',
                }}
                key={index}
                onClick={() => setSelectedDetailsTab(index)}
              >
                <CustomSvg
                  svg={tab?.tabIcon}
                  colors={{
                    fill: selectedDetailsTab === index ? '#32a7e8' : '#000000',
                  }}
                  width={24}
                />
                <span
                  className="header-tab-text primary-font-semibold"
                  style={{
                    color: selectedDetailsTab === index ? '#32a7e8' : '#000000',
                  }}
                >
                  {tab.tabName}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <span className="group-thread-details-header-text primary-font-semibold">
            Group Details
          </span>
        )}
        <div className="group-thread-details-header-right">
          {channelType !== 'WAHA' && (
            <Tooltip title="Edit" arrow>
              <img
                src={SHARED_SVGS.EditBlackIcon}
                alt="edit-icon"
                className="group-thread-details-header-right-edit"
                onClick={() => {
                  dispatch(updateOpenDrawer({ open: true, drawer: 'edit' }));
                }}
                width={20}
                height={20}
              />
            </Tooltip>
          )}
          <Tooltip title="Close" arrow>
            <img
              src={SHARED_SVGS.CloseIconNew}
              alt="close-icon"
              className="group-thread-details-header-right-close new"
              onClick={() => onClose?.(false)}
            />
          </Tooltip>
        </div>
      </div>

      {selectedDetailsTab === 0 &&
        existenChannelSubType === GroupSubTypeEnum.CUST && (
          <ThreadSummary
            onIdentifyPress={onIdentifyPress}
            isGroupThread={true}
            groupInfo={{
              profilePic,
              channelId,
              groupName,
              description,
              channelType,
              channelSubtype,
              showSubtypeEdit,
              setShowSubtypeEdit,
              subTypeLabels,
              selectedCustomer,
              existenChannelSubType,
              setChannelSubtype,
              setSelectedCustomer,
              taggedCustomerId,
              onUpdateChannelSubtype,
              subTypeError,
            }}
          />
        )}
      {(selectedDetailsTab === 1 ||
        existenChannelSubType !== GroupSubTypeEnum.CUST) && (
        <div className="group-thread-details-body">
          {existenChannelSubType !== GroupSubTypeEnum.CUST && (
            <div className="group-info">
              {profilePic ? (
                <img
                  src={profilePic}
                  alt="group-avatar"
                  className="group-info-avatar-img"
                />
              ) : (
                <div className="avatar-with-icon">
                  <Avatar
                    variant={
                      channelSubtype === GroupSubTypeEnum.CUST ||
                      channelType === 'THG' ||
                      channelType === 'INT' ||
                      channelType === GroupTypeEnum.WAHA ||
                      channelType === GroupTypeEnum.WAGR
                        ? 'group'
                        : 'user'
                    }
                    id={channelId}
                    size="small"
                    title={groupName}
                    isChannel={true}
                  />
                  {channelType !== GroupTypeEnum.WAHA && (
                    <div className="avatar-icon-badge waha">
                      <img
                        src={
                          channelSubtype === 'THG'
                            ? ChatSVGS.ZotokWhiteBorder
                            : channelType === 'WAGR' &&
                                channelSubtype === 'BROD'
                              ? ChatSVGS.BroadcastWhiteBorder
                              : ChatSVGS.WhatsappWhiteBorder
                        }
                        alt="waha-icon"
                        className="waha-icon"
                      />
                    </div>
                  )}
                  {channelType === GroupTypeEnum.WAHA && (
                    <div className={`avatar-icon-badge waha`}>
                      <img
                        src={ChatSVGS.WhatsappWhiteBorder}
                        alt="status"
                        className="waha-icon"
                      />
                    </div>
                  )}
                </div>
              )}
              <div className="group-info-name ">
                <span className="group-info-name-text primary-font-regular">
                  {groupName}
                </span>
              </div>
              {description && (
                <span className="group-info-description primary-font-regular">
                  {description}
                </span>
              )}
              <span className="group-info-underline"></span>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: '12px',
                  justifyContent: 'space-between',
                }}
              >
                <div className="group-info-type">
                  <div className="group-info-type-left">
                    <span className="group-info-type-left-title primary-font-regular">
                      Group Type
                    </span>
                    <span className="group-info-type-left-description primary-font-regular">
                      {channelType} Group
                    </span>
                  </div>
                </div>
                {channelSubtype && !showSubtypeEdit && (
                  <div className="group-info-type">
                    <div className="group-info-type-left">
                      <span className="group-info-type-left-title primary-font-regular">
                        classification
                      </span>

                      <span className="group-info-type-left-description primary-font-regular">
                        {subTypeLabels[channelSubtype ?? null]}
                      </span>
                    </div>
                    {channelType === 'WAHA' && (
                      <img
                        src={SHARED_SVGS.EditBlackIcon}
                        alt="edit-icon"
                        className="group-thread-details-header-right-edit"
                        onClick={() => setShowSubtypeEdit(true)}
                        width={20}
                        height={20}
                      />
                    )}
                  </div>
                )}
              </div>
              {selectedCustomer?.name &&
                channelSubtype === 'CUST' &&
                !showSubtypeEdit && (
                  <div className="group-info-customer-list">
                    <span className="group-info-customer-list-title primary-font-regular">
                      Customers
                    </span>
                    <div className="group-info-customer">
                      <ZoAvatar title={selectedCustomer?.name} />
                      <div className="group-info-customer-container">
                        <span className="group-info-customer-container-title primary-font-regular">
                          {selectedCustomer?.name}
                        </span>
                        <span className="group-info-customer-container-description primary-font-regular">
                          {selectedCustomer?.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              {channelType === 'WAHA' &&
                (showSubtypeEdit || !existenChannelSubType) && (
                  <div className="group-type-selection">
                    <div className="group-type-selection-classification">
                      <SubtypeClassification
                        channelSubtype={channelSubtype}
                        setChannelSubtype={setChannelSubtype}
                      />
                      {channelSubtype === GroupSubTypeEnum.CUST && (
                        <CustomerSelectionDropdown
                          onSelect={(customer) => {
                            setSelectedCustomer(customer);
                          }}
                          selectedCustomer={selectedCustomer}
                          setSelectedCustomer={setSelectedCustomer}
                          taggedCustomerId={taggedCustomerId}
                        />
                      )}
                      {subTypeError && (
                        <span className="group-type-selection-error primary-font-regular">
                          {subTypeError}*
                        </span>
                      )}
                    </div>

                    <div className="group-type-selection-footer">
                      {existenChannelSubType && (
                        <ZoButton
                          onClick={() => {
                            setShowSubtypeEdit(false);
                          }}
                          label={'Cancel'}
                          variant="secondary"
                          className="save-btn"
                        />
                      )}
                      <ZoButton
                        onClick={onUpdateChannelSubtype}
                        label={'Save'}
                        className="save-btn"
                      />
                    </div>
                  </div>
                )}
            </div>
          )}

          {channelSubtype === GroupSubTypeEnum.CUST && (
            <div className="group-commerce">
              {topListItems?.map((item, index) => (
                <div
                  className="group-commerce-item"
                  onClick={item?.action}
                  key={index}
                  style={{
                    ...(index !== topListItems.length - 1
                      ? { borderBottom: '1px solid #d9d9d9' }
                      : {}),
                  }}
                >
                  <div className="group-commerce-item-left">
                    <img src={item?.icon} alt="*" />
                    <span className="comms-font-size-regular primary-font-regular">
                      {item?.name}
                    </span>
                  </div>
                  <img src={SHARED_SVGS.ToggleClose} alt="right-arrow" />
                </div>
              ))}
            </div>
          )}

          <div className="group-media">
            {bottomListItems?.map((item, index) => (
              <div
                className="group-media-item"
                onClick={item?.action}
                key={index}
              >
                <div className="group-media-item-left">
                  <img src={item?.icon} alt="*" />
                  <span className="comms-font-size-regular primary-font-regular">
                    {item?.name}
                  </span>
                </div>
                <img src={SHARED_SVGS.ToggleClose} alt="right-arrow" />
              </div>
            ))}
          </div>

          <div className="group-members">
            <div className="group-members-header">
              <span className="group-members-header-text primary-font-regular">
                Members ({totalCount})
              </span>
              {channelSubtype !== 'CUST' && (
                <div
                  className="group-members-header-btn"
                  onClick={() => onAddMembersClick?.()}
                >
                  <img
                    src={SHARED_SVGS.AddCircle}
                    alt="add-icon"
                    className="group-members-header-btn-icon"
                  />
                  <span className="group-members-header-btn-text primary-font-regular">
                    Add
                  </span>
                </div>
              )}
            </div>

            <div className="group-members-filters">
              {[
                { id: 'all', label: 'All' },
                { id: 'sales', label: 'Sales' },
                { id: 'customer', label: 'Customers' },
                { id: 'contact', label: 'Contact' },
                { id: 'guest', label: 'Guest' },
                { id: 'cfa', label: 'CFA' },
                { id: 'member', label: 'Member' },
              ].map((filter) => (
                <div
                  key={filter.id}
                  className={`filter-chip ${
                    selectedFilter === filter.id ? 'selected' : ''
                  } primary-font-regular`}
                  onClick={() =>
                    setSelectedFilter(filter.id as 'all' | UserType)
                  }
                >
                  {filter.label}
                </div>
              ))}
            </div>

            <div className="group-members-list">
              {sections.flatMap((section, sectionIdx) =>
                section.items
                  .filter((item: any) => {
                    if (selectedFilter === 'all') return true;
                    const userType = section.getUserType(item);
                    return userType === selectedFilter;
                  })
                  .map((item: any, itemIdx: number) => {
                    const filteredSections = sections.map((s) => ({
                      ...s,
                      items: s.items.filter((i: any) => {
                        if (selectedFilter === 'all') return true;
                        const ut = s.getUserType(i);
                        return ut === selectedFilter;
                      }),
                    }));

                    const totalFilteredItems = filteredSections.reduce(
                      (acc, s) => acc + s.items.length,
                      0
                    );

                    const currentSectionFilteredItems =
                      filteredSections[sectionIdx].items;

                    const isLastItem =
                      itemIdx === currentSectionFilteredItems.length - 1;

                    let itemsBeforeThisSection = 0;
                    for (let i = 0; i < sectionIdx; i++) {
                      itemsBeforeThisSection +=
                        filteredSections[i].items.length;
                    }
                    const globalIndex = itemsBeforeThisSection + itemIdx;

                    const noBorder = globalIndex === totalFilteredItems - 1;
                    const props = section.mapProps(item);

                    const userType = section.getUserType(item);

                    const visibleOptions = MEMBER_MENU_OPTIONS.filter(
                      (opt) =>
                        opt.showFor?.includes(section.type) &&
                        !(
                          channelSubtype === 'CUST' &&
                          opt.id === 'remove-from-group'
                        )
                    );

                    return (
                      <GroupMember
                        key={props.id}
                        {...props}
                        url={props.avatar}
                        userType={userType as UserType}
                        noBorder={noBorder}
                        menuOptions={visibleOptions}
                      />
                    );
                  })
              )}
            </div>
          </div>
          <CustomerContactDrawer
            module="comms"
            open={openCustomerContactDrawer}
            onClose={() => {
              setOpenCustomerContactDrawer({
                isOpen: false,
                status: 'new',
              });
            }}
          />
        </div>
      )}
      <SubtypeConfirmationModal
        open={openBusinessGroupConfirmation}
        onClose={() => {
          setOpenBusinessGroupConfirmation(false);
        }}
        groupName={groupName}
        isLoading={isUpdating}
        onSave={confirmNonBusinessGroup}
      />
    </div>
  );
};
