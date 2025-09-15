import React from 'react';
import './customer-group.scss';
import { CustomerGroupSidebar } from '../customer-group-sidebar/customer-group-sidebar';
import { WahaGroupMembers, WahaGroups } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Avatar,
  CustomPopUp,
  Hoverable,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import { CustomerGroupHeader } from '../customer-group-header/customer-group-header';
import { whatsappGroupMembers } from '../config/whatsapp-group-members';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { GetString } from '@zonofi/zo-components';
import { CustomerGroupFooter } from '../customer-group-footer/customer-group-footer';
import { SVGS } from '@zonofi/commerce-design-system';
import { Button } from '@mui/material';
import { NameMatch } from '../hooks/use-sync-whatsapp';
import _ from 'lodash';

interface CustomerGroupProps {
  groups?: WahaGroups[];
  selectedGroup?: WahaGroups;
  phoneNumber?: string;
  name?: string;
  profilePic?: string;
  wahaGroupMembers?: WahaGroupMembers[];
  onSelectedGroup: React.Dispatch<React.SetStateAction<WahaGroups | undefined>>;
  setSearchKey: React.Dispatch<React.SetStateAction<string>>;
  searchKey: string;
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onCreateBulkCustomers: () => void;
  setPopup: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
  popup: {
    open: boolean;
    id: string;
  };
  setNameMatch: React.Dispatch<React.SetStateAction<NameMatch[]>>;
  nameMatch: NameMatch[];
  isWahaGroupMembersLoading: boolean;
}

export const CustomerGroup: React.FC<CustomerGroupProps> = ({
  groups,
  wahaGroupMembers,
  phoneNumber,
  name,
  profilePic,
  onSelectedGroup,
  setSearchKey,
  searchKey,
  selectedGroup,
  selectedIds,
  setSelectedIds,
  onCreateBulkCustomers,
  setPopup,
  popup,
  setNameMatch,
  nameMatch,
  isWahaGroupMembersLoading,
}) => {
  const checkboxData = {
    checkboxIcon: (() => {
      if (!selectedIds?.length) {
        return SHARED_SVGS.UncheckedBox;
      }
      if (
        wahaGroupMembers?.filter((x) => !x?.exists)?.map((y) => y?.id)
          ?.length === selectedIds.length
      ) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      if (
        wahaGroupMembers
          ?.filter((x) => !x?.exists)
          ?.map((y) => y?.id)
          ?.every((z) => selectedIds?.includes(z))
      ) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
          wahaGroupMembers?.filter((x) => !x?.exists)?.map((y) => y?.id) ?? []
        );
      }
    },
  };

  const createCustomerDropdown = (
    id: string,
    options: {
      inviteId: string;
      name: string;
      phone: string;
    }[]
  ) => {
    return (
      <CustomPopUp
        open={popup?.open && popup?.id === id}
        disabled={false}
        onOpen={() => {
          setPopup({
            open: true,
            id,
          });
        }}
        onClose={() => {
          setPopup({
            open: false,
            id: '',
          });
        }}
        icon={
          <div
            style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
          >
            <Button
              startIcon={null}
              endIcon={
                <img
                  src={SHARED_SVGS.ArrowDown}
                  alt=""
                  style={{
                    transition: 'transform 0.3s ease',
                    transform:
                      popup?.open && popup?.id === id
                        ? 'rotate(0deg)'
                        : 'rotate(180deg)',
                    width: '16px',
                  }}
                />
              }
              sx={{
                color: '#33A7E8',
                textTransform: 'none',
                border: '1px solid #D9D9D9',
                width: '192.5px',
                justifyContent: 'space-between',
                fontSize: {
                  xs: 14,
                  sm: 14,
                  md: 14,
                  lg: 14,
                  xl: 16,
                },
              }}
            >
              <GetString
                text={
                  nameMatch?.find((x) => x?.id === id) &&
                  !_.isEmpty(nameMatch?.find((x) => x?.id === id)?.inviteId)
                    ? 'Update to'
                    : 'Create New'
                }
              />
            </Button>
            {nameMatch?.find((x) => x?.id === id)?.inviteId &&
              !_.isEmpty(nameMatch?.find((x) => x?.id === id)?.inviteId) && (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    width: 192.5,
                    ...globalStyles.mT2,
                  }}
                >
                  <GetString
                    text={
                      options
                        ?.find(
                          (item) =>
                            item?.inviteId ===
                              nameMatch?.find((x) => x?.id === id)?.inviteId ||
                            ''
                        )
                        ?.name?.replace('091', '+91 ') ?? ''
                    }
                    fontSize="10px"
                    fontColor="#8C8C8C"
                  />
                  <GetString
                    text={
                      options
                        ?.find(
                          (item) =>
                            item?.inviteId ===
                              nameMatch?.find((x) => x?.id === id)?.inviteId ||
                            ''
                        )
                        ?.phone?.replace('091', '+91 ') ?? ''
                    }
                    fontSize="10px"
                    fontColor="#8C8C8C"
                  />
                </div>
              )}
          </div>
        }
        iconStyles={{
          cursor: 'pointer',
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          backgroundColor: 'inherit',
        }}
        event="click"
        arrow={false}
        position={['bottom right', 'bottom right']}
        content={
          <div
            style={{
              backgroundColor: '#fff',
              borderWidth: 1,
              boxShadow: '0px 0px 12px 0px rgba(0, 0, 0, 0.25)',
              borderRadius: 6,
              paddingTop: 8,
              paddingBottom: 8,
              width: 228,
            }}
          >
            <Hoverable>
              {(hovered) => (
                <div
                  onClick={() => {
                    const obj = nameMatch?.find((x) => x?.id === id);
                    if (obj && obj?.inviteId && !_.isEmpty(obj?.inviteId)) {
                      const newData = nameMatch?.map((item) => {
                        if (item?.id === id) {
                          return { ...item, createNew: true, inviteId: '' };
                        } else {
                          return item;
                        }
                      });
                      setNameMatch(newData);
                    } else {
                      setNameMatch([
                        ...nameMatch,
                        {
                          id,
                          createNew: true,
                          inviteId: '',
                        },
                      ]);
                    }
                    setPopup({
                      open: false,
                      id: '',
                    });
                  }}
                  style={{
                    backgroundColor:
                      nameMatch?.find((x) => x?.id === id)?.createNew || hovered
                        ? '#e8f4fb'
                        : 'transparent',
                    borderColor:
                      nameMatch?.find((x) => x?.id === id)?.createNew || hovered
                        ? '#78c4ef'
                        : 'transparent',
                  }}
                >
                  <div
                    style={{ padding: '10px 16px' }}
                    className="customer-list-add-customer-button-text"
                  >
                    <GetString text="Create New" />
                  </div>
                </div>
              )}
            </Hoverable>

            <div
              style={{
                backgroundColor: '#D9D9D9',
                height: '1px',
                width: '100%',
              }}
            />

            <GetString
              text="OR UPDATE TO"
              fontColor="#8C8C8C"
              fontSize="12px"
              fontStyle="semibold"
              style={{ ...globalStyles.p16 }}
            />

            {options?.map((item) => (
              <Hoverable>
                {(hovered) => (
                  <div
                    onClick={() => {
                      const obj = nameMatch?.find((x) => x?.id === id);
                      if (obj && obj?.id) {
                        const newData = nameMatch?.map((y) => {
                          if (y?.id === id) {
                            return {
                              ...y,
                              createNew: false,
                              inviteId: item.inviteId,
                            };
                          } else {
                            return y;
                          }
                        });
                        setNameMatch(newData);
                      } else {
                        setNameMatch([
                          ...nameMatch,
                          {
                            id,
                            createNew: false,
                            inviteId: item?.inviteId,
                          },
                        ]);
                      }
                      setPopup({
                        open: false,
                        id: '',
                      });
                    }}
                    style={{
                      backgroundColor:
                        nameMatch?.find((x) => x?.id === id)?.inviteId ===
                          item?.inviteId || hovered
                          ? '#e8f4fb'
                          : 'transparent',
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                      padding: '8px 16px',
                    }}
                  >
                    <GetString
                      text={
                        item?.name?.includes('091')
                          ? item?.name?.replace('091', '+91 ')
                          : item?.name
                      }
                      fontStyle="semibold"
                      fontSize="14px"
                    />
                    <GetString
                      text={
                        item?.phone ? item?.phone?.replace('091', '+91 ') : '-'
                      }
                      fontSize="12px"
                    />
                  </div>
                )}
              </Hoverable>
            ))}
          </div>
        }
      />
    );
  };

  const getGroupStatus = (
    exist: boolean,
    nameMatch: boolean,
    id: string,
    name_match: {
      inviteId: string;
      name: string;
      phone: string;
    }[]
  ) => {
    if (nameMatch && !exist) {
      return createCustomerDropdown(id, name_match);
    } else if (exist) {
      return (
        <GetString
          text={'Skip'}
          fontColor="#1F1F1F"
          fontSize="12px"
          style={{ backgroundColor: '#F0F0F0', padding: 6, borderRadius: 4 }}
        />
      );
    } else {
      return (
        <GetString
          text={'Create New'}
          fontColor="#135439"
          fontSize="12px"
          style={{ backgroundColor: '#CCEFE0', padding: 6, borderRadius: 4 }}
        />
      );
    }
  };

  const getGroupsData = () => {
    return wahaGroupMembers?.map((item, index) => ({
      sNo: {
        title: index + 1,
        image: (
          <img
            src={
              item?.exists
                ? SVGS.CheckboxDisabled
                : selectedIds?.includes(item?.id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
            }
            width={item?.exists ? '20px' : '15px'}
            height={item?.exists ? '20px' : '15px'}
            style={{
              paddingLeft: item?.exists ? '2px' : '4px',
              paddingRight: '12px',
              cursor: 'pointer',
            }}
            onClick={() => {
              if (!item?.exists) {
                selectedIds?.some((id) => item?.id === id)
                  ? setSelectedIds(selectedIds?.filter((x) => x !== item?.id))
                  : setSelectedIds([
                      ...(selectedIds ? selectedIds : []),
                      item?.id,
                    ]);
              }
            }}
          />
        ),
      },
      members: (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <Avatar title={item.name} size={32} cfa={true} />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.mL10,
            }}
          >
            <GetString text={`${item.name}`} fontSize="14x" />

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              {item?.exists ? (
                <GetString
                  text={'Existing'}
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />
              ) : (
                <GetString
                  text={'New Customer'}
                  fontSize="12px"
                  fontColor="#2ABB7F"
                  fontStyle="semibold"
                />
              )}

              {item?.name_match && (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <div style={{ ...globalStyles.mL6, ...globalStyles.mR6 }}>
                    <GetString text={'•'} fontSize="16px" fontColor="#D99100" />
                  </div>
                  <GetString
                    text={'Partially Found'}
                    fontSize="12px"
                    fontColor="#D99100"
                    fontStyle="semibold"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ),
      mobileNumber: item?.phone ? item?.phone?.replace('091', '+91 ') : '-',
      groupStatus: getGroupStatus(
        item?.exists,
        typeof item?.name_match !== 'boolean',
        item?.id,
        typeof item?.name_match !== 'boolean' ? item?.name_match : []
      ),
    }));
  };

  const columns = useReactTableCell(
    whatsappGroupMembers,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );
  return (
    <div className="sync-whatsapp-customer-group">
      <CustomerGroupSidebar
        groups={groups}
        phoneNumber={phoneNumber}
        name={name}
        profilePic={profilePic}
        onSelectedGroup={onSelectedGroup}
        setSearchKey={setSearchKey}
        searchKey={searchKey}
        selectedGroup={selectedGroup}
      />
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumn,
          width: '100%',
        }}
      >
        <CustomerGroupHeader
          wahaGroupMembers={wahaGroupMembers}
          wahaGroups={selectedGroup}
        />
        {isWahaGroupMembersLoading ? (
          <TableSkeleton columnCount={4} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getGroupsData() || []}
            overrideCellWidth={true}
            customStyles={{
              borderTop: '1px solid #EEEFF2',
              borderBottom: '1px solid #EEEFF2',
            }}
            wrapperClassName={'fixActionColumn custom-table'}
          />
        )}

        {selectedIds?.length > 0 ? (
          <CustomerGroupFooter
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            createCustomers={() => {
              onCreateBulkCustomers();
            }}
          />
        ) : null}
      </div>
    </div>
  );
};
