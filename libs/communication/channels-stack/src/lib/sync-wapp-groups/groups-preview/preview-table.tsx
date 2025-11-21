import React, { useContext, useState } from 'react';
import {
  AllInclusiveTable,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import {
  ColumnConfig,
  PreviewWhatsAppSyncCustomer,
  WhatsAppSyncCustomerStatus,
  WhatsAppSyncCustomerType,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { TailSpin } from 'react-loader-spinner';
import { isUndefined } from 'lodash';

export const PreviewTable: React.FC<{
  isMapping: boolean;
  isSyncing: boolean;
  selectedGroupCustomers: PreviewWhatsAppSyncCustomer[];
  selectedUsers: PreviewWhatsAppSyncCustomer[];
  setSelectedUsers: (val: PreviewWhatsAppSyncCustomer[]) => any;
  onCheck: (val: PreviewWhatsAppSyncCustomer) => any;
  onSubmit: () => any;
  updateName: (name: string, rowIndex: number) => void;
}> = ({
  isMapping,
  isSyncing,
  selectedGroupCustomers,
  selectedUsers,
  setSelectedUsers,
  onCheck,
  onSubmit,
  updateName,
}) => {
  const { theme } = useContext(ThemeContext);

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S.No.',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
    customerName: {
      name: 'Customer Name',
      isComponent: true,
    },
    mobileNumber: {
      name: 'Mobile Number',
    },
    status: {
      name: 'Group Status',
    },
  };

  const checkboxData = {
    checkboxIcon:
      selectedUsers?.length === selectedGroupCustomers?.length
        ? COMMS_SVGS.CheckboxCheckedSVG
        : selectedUsers?.length > 0
          ? COMMS_SVGS.CheckboxNeutralSVG
          : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedUsers?.length > 0) {
        setSelectedUsers([]);
      } else {
        setSelectedUsers(selectedGroupCustomers ?? []);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const getRowCellDataMap = (data: PreviewWhatsAppSyncCustomer[]) => {
    return data?.map((item, index) => {
      const isSelected = selectedUsers?.find(
        (user) => user?.mobileNumber === item?.mobileNumber
      );
      const statusColor = () => {
        if (item?.type === WhatsAppSyncCustomerType.TEAM) {
          return '#626F86';
        }
        if (
          item?.status === WhatsAppSyncCustomerStatus.NEW_USER ||
          item?.status === WhatsAppSyncCustomerStatus.NOT_IN_GROUP
        ) {
          return '#2ABB7F';
        }
        if (item?.status === WhatsAppSyncCustomerStatus.ALREADY_IN_GROUP) {
          return '#626F86';
        }
        if (item?.status === 'To Be Removed') {
          return '#DD360C';
        }
        return '#626F86';
      };

      const statusText = () => {
        if (
          item?.status === WhatsAppSyncCustomerStatus.NEW_USER ||
          item?.status === WhatsAppSyncCustomerStatus.NOT_IN_GROUP
        ) {
          return (
            <>
              <COMMS_SVGS.GreenCircle /> <span>To Be Added</span>
            </>
          );
        }
        if (item?.status === WhatsAppSyncCustomerStatus.ALREADY_IN_GROUP) {
          return (
            <>
              <COMMS_SVGS.GreyTick /> <span>Existing</span>
            </>
          );
        }
        return item?.status;
      };

      return {
        sNo: {
          title: (index + 1)?.toString(),
          image: (
            <div
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
              onClick={() => (isUndefined(item?.title) ? null : onCheck(item))}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                  }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                    opacity: isUndefined(item?.title) ? 0.3 : 1,
                  }}
                />
              )}
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: (
          <div
            style={{
              ...theme.fontConfig.regular,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span className="comms-font-size-regular">
              {item?.title ? (
                item?.title
              ) : item?.status === WhatsAppSyncCustomerStatus.NEW_USER &&
                item?.type !== WhatsAppSyncCustomerType.TEAM ? (
                <Input
                  theme={theme}
                  updateName={(name) => updateName(name, index)}
                />
              ) : (
                '-'
              )}
            </span>
            <span
              style={{
                color:
                  item?.status === WhatsAppSyncCustomerStatus.NEW_USER &&
                  !item?.type
                    ? '#2ABB7F'
                    : '#626F86',
              }}
              className={'comms-font-size-small'}
            >
              {item?.status === WhatsAppSyncCustomerStatus.NEW_USER &&
              !item?.type
                ? 'New Customer'
                : ''}
              {item?.status !== WhatsAppSyncCustomerStatus.NEW_USER &&
              item?.type !== WhatsAppSyncCustomerType.TEAM &&
              item?.type !== ''
                ? item?.subTitle
                  ? item?.subTitle
                  : 'Existing Customer'
                : null}
              {item?.type === WhatsAppSyncCustomerType.TEAM ? (
                <>
                  {item?.subTitle}
                  {` - Team Member`}
                </>
              ) : null}
            </span>
          </div>
        ),
        mobileNumber: `+${item?.mobileNumber}`,
        status: (
          <div
            style={{
              color: statusColor(),
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
            className="comms-font-size-regular"
          >
            {isMapping ? `Mapping` : statusText()}
          </div>
        ),
      };
    });
  };

  console.log('selectedGroupCustomers: ', selectedGroupCustomers);

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(selectedGroupCustomers ?? [])}
      />
      <div className="sync-wapp-action-footer">
        <div className="sync-wapp-action-bar">
          <span
            className="sync-wapp-selected-text comms-font-size-regular"
            style={theme.fontConfig.semiBold}
          >
            {isMapping ? `Mapping` : `${selectedUsers?.length} Selected`}
          </span>
          <button
            className="comms-font-size-regular"
            style={theme.fontConfig.semiBold}
            onClick={onSubmit}
            disabled={selectedUsers?.length === 0 || isSyncing}
          >
            {isSyncing ? (
              <TailSpin
                height={18}
                width={18}
                color={'#ffffff'}
                strokeWidth={2.6}
              />
            ) : (
              `Sync Contacts`
            )}
          </button>
        </div>
      </div>
    </>
  );
};

const Input = ({
  theme,
  updateName,
}: {
  theme: any;
  updateName: (val: string) => any;
}) => {
  const [val, setVal] = useState('');
  const [showInput, setShowInput] = useState(false);
  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
      }}
    >
      {showInput ? (
        <>
          <input
            style={{
              border: '1px solid #d0cfcf',
              borderRadius: 6,
              width: '100%',
              background: 'inherit',
              padding: 4,
              paddingTop: 2,
              paddingBottom: 2,
            }}
            className="comms-font-size-small"
            onChange={(e) => {
              setVal(e?.target.value);
            }}
            value={val}
          />
          <COMMS_SVGS.DoneTick
            width={18}
            onClick={() => updateName(val)}
            style={{ cursor: 'pointer' }}
          />
          <COMMS_SVGS.CloseCross
            width={15}
            onClick={() => setShowInput(false)}
            style={{ cursor: 'pointer' }}
          />
        </>
      ) : (
        <span
          className="comms-font-size-regular "
          style={{
            ...theme.fontConfig.regular,
            color: '#34a7e8',
            cursor: 'pointer',
            textDecorationLine: 'underline',
          }}
          onClick={() => setShowInput(true)}
        >
          Add Name
        </span>
      )}
    </div>
  );
};
