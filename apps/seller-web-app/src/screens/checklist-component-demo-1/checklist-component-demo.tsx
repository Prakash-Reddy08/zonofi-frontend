import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

// export const CHECKLIST_COMPONENT_DEMO_LIST = [
//   {
//     name: 'Build Customer List',
//     description:
//       'Quickly add new customer details to manage and streamline your.',
//     button: 'Build Customers',
//   },
//   {
//     name: 'Manage Catalogue List',
//     description:
//       'Quickly add new customer details to manage and streamline your.',
//     button: 'Build Catalogue',
//   },
//   {
//     name: 'Build Customer List',
//     description:
//       'Easily connect your WhatsApp Business Account to start engaging with customers.',
//     button: 'Setup WABA',
//   },
//   {
//     name: 'Publish Campaign',
//     description:
//       'Quickly add new customer details to manage and streamline your.',
//     button: 'Publish',
//   },
// ];

const SOCKET_URL = 'https://api.usertour.io';
export const ChecklistComponentDemo = () => {
  const userID = useAppSelector(getUserId);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [checklistItem, setChecklistItem] = useState<any>({});

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      extraHeaders: {
        Origin: 'http://localhost:4200',
      },
    });

    socket.on('connect', () => {
      console.log('Socket /checklist-component connected:', socket.id);
      socket.emit(
        'list-contents',
        {
          token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
          mode: 'normal',
          userId: userID,
        },
        (res) => {
          if (res && res?.find((item) => item?.type === 'checklist')) {
            setChecklistItem(res?.find((item) => item?.type === 'checklist'));
          }
          console.log('socket list-contents for new checklist: ', res);
        }
      );
    });

    return () => {
      socket.off('connect');
      socket.off('list-contents');
      socket.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        background: 'transparent',
        padding: '16px 12px',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        className="primary-font-regular"
        style={{
          display: 'flex',
          width: '100%',
          gap: '16px',
          alignItems: 'center',
          background: 'white',
          borderRadius: '8px',
          padding: '24px 20px',
          border: '1px solid #D9D9D9',
          boxShadow: '0px 4px 12px 0px rgba(0, 0, 0, 0.16)',
        }}
      >
        {checklistItem?.data?.items?.map((item, idx) => {
          return (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #D9D9D9',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '32px',
                  padding: '16px',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    lineHeight: '14px',
                    padding: '2px 8px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    background: '#F0F0F0',
                    borderRadius: '50px',
                  }}
                >
                  STEP {idx + 1}
                </span>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '2px',
                  }}
                >
                  <span
                    className="primary-font-semibold"
                    style={{ fontSize: '14px', lineHeight: '20px' }}
                  >
                    {item?.name}
                  </span>
                  <span
                    className="primary-font-regular"
                    style={{ fontSize: '12px', lineHeight: '16px' }}
                  >
                    {item?.description}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    background:
                      'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
                    alignItems: 'center',
                    alignSelf: 'center',
                    fontSize: '14px',
                    padding: '12px 16px',
                    width: '100%',
                    lineHeight: '20px',
                    justifyContent: 'center',
                    boxSizing: 'border-box',
                    borderRadius: '8px',
                    color: 'white',
                    cursor: 'pointer',
                  }}
                  className="primary-font-semibold"
                >
                  {item?.name?.split(' ')?.slice(0, 2)?.join(' ')}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
