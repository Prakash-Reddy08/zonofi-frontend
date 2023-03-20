import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
import { SVGS } from '../../Assets';

import {
  useAppSelector,
  dispatch,
  getCustomerState,
  updateSelectAllReminders,
  getPrincipalWorkspaceDetails,
  useLazyGetRemindersQuery,
  useLazyRemoveCustomerReminderQuery,
  updateReminderPayload,
  selectSingleReminder,
  updateReminderSelectionById,
  ReminderRecord,
} from '@zonofi/seller-rtk-store';

import { currencyFormat } from '@zonofi/seller-helpers';
//todo
import moment from 'moment-timezone';
import ReactTable from '../../ReactTable';

const ManageReminders = ({ imageChar, setShowReminderMethod }) => {
  const customerState = useAppSelector(getCustomerState);
  const remindersData = customerState?.remindersData;
  const isAllSelected = customerState?.isSelectAllReminders;
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails).customerId;
  const [idList, setIdList] = useState([]);
  const [fetchReminders] = useLazyGetRemindersQuery();
  const [removeCustomerReminder, removeCustomerReminderRes] =
    useLazyRemoveCustomerReminderQuery();

  useEffect(() => {
    setIdList(
      remindersData
        ?.filter((x) => {
          return x.isSelected === true;
        })
        .map((x) => {
          return {
            inviteId: x.inviteId ?? '',
            profilePic: x?.profilePic ?? '',
            companyName: x.customerName ?? '',
          };
        })
    );
  }, [remindersData]);

  useEffect(() => {
    dispatch(updateReminderPayload({ inviteIds: idList }));
  }, [idList]);

  useEffect(() => {
    buildReminderData();
  }, [workspaceId]);

  const handleAllSelection = (isSelected) => {
    dispatch(updateSelectAllReminders({ isAllSelected: isSelected }));
  };
  const handleReminderSelection = (selectedId, isSelected) => {
    dispatch(
      updateReminderSelectionById({ id: selectedId, selected: isSelected })
    );
  };
  const singleReminder = (selectedId, isSelected) => {
    dispatch(selectSingleReminder({ id: selectedId, selected: isSelected }));
  };

  const buildReminderData = async () => {
    const payloadObj = { workspaceId: workspaceId };
    await fetchReminders(payloadObj);
  };

  const deleteReminder = async (inviteId) => {
    const payloadObj = { workspaceId: workspaceId, inviteId: [inviteId] };
    await removeCustomerReminder(payloadObj);
    if (removeCustomerReminderRes?.data?.statusCode === 200) {
      buildReminderData();
    }
  };

  const createdReminder = (icon, sentTime, isSent) => {
    return (
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: 8,
          backgroundColor: '#282933',
          borderRadius: 6,
          width: 140,
        }}
      >
        <img src={icon} height={20} width={20} alt="" />
        <Text
          style={{
            fontSize: 14,
            fontFamily: 'Fira Sans',
            color: '#FFFFFF',
            marginLeft: 6,
            marginRight: 21,
          }}
        >
          {sentTime}
        </Text>
        <img
          src={isSent ? SVGS.CheckCircleIconSVG : SVGS.CircleIconSVG}
          height={20}
          width={20}
          alt=""
        />
      </View>
    );
  };

  const columns = [
    {
      id: 'companyName',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '25rem',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                textAlign: 'center',
                paddingLeft: 15,
                cursor: 'pointer',
              }}
              onClick={() => {
                handleAllSelection(!isAllSelected);
              }}
            >
              {isAllSelected ? (
                <img src={SVGS.CheckBoxGreenSVG} alt="" />
              ) : (
                <img src={SVGS.CheckBox} alt="" />
              )}
            </div>
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
                textAlign: 'left',
                paddingLeft: '25px',
              }}
            >
              Company Name
            </span>
          </div>
        );
      },
      accessor: (data: ReminderRecord) => {
        const customerName = data.customerName ?? 'Unknown';
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '25rem',
              alignItems: 'center',
              paddingBottom: 5,
              paddingTop: 5,
            }}
          >
            <div
              style={{
                textAlign: 'center',
                paddingLeft: 15,
                cursor: 'pointer',
                paddingRight: 5,
              }}
              onClick={(event) => {
                handleReminderSelection(data?.id, !data?.isSelected);
              }}
            >
              {data?.isSelected ? (
                <img src={SVGS.CheckBoxGreenSVG} alt="" />
              ) : (
                <img src={SVGS.CheckBox} alt="" />
              )}
            </div>
            <span style={{ textDecoration: 'none' }}>
              <CustomAvatar
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  marginLeft: 10,
                  marginRight: 15,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                userName={customerName}
                source={''}
                title={imageChar(customerName)}
              />
            </span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '15rem',
                maxWidth: '85%',
              }}
            >
              <span
                style={{
                  textDecoration: 'none',
                  fontFamily: 'Fira Sans',
                  fontWeight: 600,
                  fontSize: 16,
                  color: Colors.zonoWhite,
                  width: '15rem',
                  maxWidth: '85%',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                }}
              >
                {customerName}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      id: 'scheduledTime',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '12rem',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Scheduled Time
            </span>
          </div>
        );
      },
      accessor: (data: ReminderRecord) => {
        const scheduledTime = data.scheduledTime ?? '-';
        return (
          <div
            style={{
              width: '12rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: Colors.zonoWhite,
                textAlign: 'center',
              }}
            >
              {moment(scheduledTime, 'HH:mm:ss').format('h:mm A')}
            </span>
          </div>
        );
      },
    },
    {
      id: 'triggerPoint',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '13rem',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Trigger Point
            </span>
          </div>
        );
      },
      accessor: (data: ReminderRecord) => {
        const triggerAmount = data?.triggerAmount ?? 0;
        return (
          <div
            style={{
              width: '13rem',
              maxWidth: '70%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: Colors.zonoWhite,
                textAlign: 'center',
              }}
            >
              {currencyFormat.format(triggerAmount) ?? 0}
            </span>
          </div>
        );
      },
    },
    {
      id: 'reminders',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'center',
              width: '27rem',
            }}
          ></div>
        );
      },
      accessor: (data: ReminderRecord) => {
        const scheduledTime = moment(data?.scheduledTime, 'HH:mm:ss').format(
          'h:mm A'
        );
        const lastSentWhatsappDate =
          data?.reminderFrequency[0]?.reminderJobHistory
            ?.lastSentWhatsappDate === null
            ? scheduledTime
            : moment(
                data?.reminderFrequency[0]?.reminderJobHistory
                  ?.lastSentWhatsappDate
              ).format('h:mm A');
        const lastSentSMSDate =
          data?.reminderFrequency[0]?.reminderJobHistory?.lastSentSMSDate ===
          null
            ? scheduledTime
            : moment(
                data?.reminderFrequency[0]?.reminderJobHistory?.lastSentSMSDate
              ).format('h:mm A');
        const lastSentEmailDate =
          data?.reminderFrequency[0]?.reminderJobHistory?.lastSentEmailDate ===
          null
            ? scheduledTime
            : moment(
                data?.reminderFrequency[0]?.reminderJobHistory
                  ?.lastSentEmailDate
              ).format('h:mm A');
        return data?.reminderFrequency?.length > 0 ? (
          <div
            style={{
              alignItems: 'center',
              padding: '5px 16px',
              textAlign: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              minWidth: '27rem',
              justifyContent: 'flex-start',
            }}
          >
            {data?.isWhatsapp && (
              <div style={{ marginRight: 6 }}>
                {createdReminder(
                  SVGS.Whatsapp,
                  lastSentWhatsappDate,
                  data?.reminderFrequency[0]?.reminderJobHistory?.isSentWhatsapp
                )}
              </div>
            )}
            {data?.isEmail && (
              <div style={{ marginRight: 6 }}>
                {createdReminder(
                  SVGS.MailIcon,
                  lastSentEmailDate,
                  data?.reminderFrequency[0]?.reminderJobHistory?.isSentEmail
                )}
              </div>
            )}
            {data?.isSMS && (
              <div style={{ marginRight: 6 }}>
                {createdReminder(
                  SVGS.SMS,
                  lastSentSMSDate,
                  data?.reminderFrequency[0]?.reminderJobHistory?.isSentSMS
                )}
              </div>
            )}
          </div>
        ) : (
          <></>
        );
      },
    },
    {
      id: 'options',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'center',
              width: '15rem',
            }}
          ></div>
        );
      },
      accessor: (data: ReminderRecord) => {
        return (
          <div
            style={{
              alignItems: 'center',
              padding: '5px 16px',
              textAlign: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            <a
              onClick={() => {
                singleReminder(data?.id, true);
                setShowReminderMethod(true);
              }}
              style={{ marginRight: '15%' }}
            >
              <img src={SVGS.CreateIcon} alt="" />
            </a>
            <a
              onClick={() => deleteReminder(data?.inviteId)}
              style={{ marginRight: '15%' }}
            >
              <img src={SVGS.DeleteEnabled} alt="" />
            </a>
          </div>
        );
      },
    },
  ];

  return (
    <ReactTable
      columns={columns}
      data={remindersData ?? []}
      isCustomer={true}
      navigation={() => {}}
    />
  );
};

export default ManageReminders;
