import React from 'react';
import './customer-group.scss';
import { CustomerGroupSidebar } from '../customer-group-sidebar/customer-group-sidebar';
import { WahaGroupMembers, WahaGroups } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import { CustomerGroupHeader } from '../customer-group-header/customer-group-header';
import { whatsappGroupMembers } from '../config/whatsapp-group-members';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { GetString } from '@zonofi/zo-components';
import { CustomerGroupFooter } from '../customer-group-footer/customer-group-footer';
import { SVGS } from '@zonofi/commerce-design-system';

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

  const getGroupStatus = (exist: boolean, nameMatch: boolean) => {
    if (nameMatch) {
      return (
        <GetString
          text={'Create New'}
          fontColor="#135439"
          fontSize="12px"
          style={{ backgroundColor: '#CCEFE0', padding: 6, borderRadius: 4 }}
        />
      );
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
              paddingLeft: '4px',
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
                  <div style={{...globalStyles.mL4, ...globalStyles.mR4}}>•</div>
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
      mobileNumber: item?.phone ?? '-',
      groupStatus: getGroupStatus(
        item?.exists,
        typeof item?.name_match !== 'boolean'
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
