// ⛔ Don't import Socket from 'dgram'
import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useEffect, useRef, useState } from 'react';
import usertour from 'usertour.js';
import { io, Socket } from 'socket.io-client';

// Create the socket once and persist via ref
const socket = io('https://api.usertour.io', {
  transports: ['websocket'],
});

export const DummyChecklist = [
  { name: 'Item1', description: 'Item1 to be clicked to complete the task' },
  { name: 'Item2', description: 'Item2 to be clicked to complete the task' },
  { name: 'Item3', description: 'Item3 to be clicked to complete the task' },
  { name: 'Item4', description: 'Item4 to be clicked to complete the task' },
];

export const ChecklistComponentTest: React.FC = () => {
  const userID = useAppSelector(getUserId);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [completed2, setCompleted2] = useState<boolean>(false);

  useEffect(() => {
    usertour.identify(userID, { name: 'dgjdg' });
  }, [userID]);
  const handleClick = (name: string, description: string) => {
    console.log('Clicked:', name);

    if (name === 'Item2' && sessionId) {
      console.log('SessionId : ', sessionId);
      socket.emit(
        'track-event',
        {
          userId: userID,
          token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
          sessionId: sessionId,
          eventData: {
            checklist_id: 'cm9l4c4jt00h712u75yuwdtdr',
            checklist_version_number: 5,
            checklist_version_id: 'cm9l72gis00hl12u7utmfket0',
            checklist_name: 'demo-checklist-1',
            checklist_task_id: 'cf47600d-98f6-453b-9bf7-2d9696ffc4ce',
            checklist_task_name: name,
            page_url: 'http://localhost:4200/checklist-demo',
            viewport_width: window.innerWidth,
            viewport_height: window.innerHeight,
          },
          eventName: 'checklist_task_clicked',
        },
        (response) => {
          console.log('📩 response track-event for item-2:', response);
          socket.emit(
            'track-event',
            {
              userId: userID,
              token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
              sessionId: sessionId,
              eventData: {
                checklist_id: 'cm9l4c4jt00h712u75yuwdtdr',
                checklist_version_number: 5,
                checklist_version_id: 'cm9l72gis00hl12u7utmfket0',
                checklist_name: 'demo-checklist-1',
                checklist_task_id: 'cf47600d-98f6-453b-9bf7-2d9696ffc4ce',
                checklist_task_name: 'Item2',
                page_url: 'http://localhost:4200/checklist-demo',
                viewport_width: 1920,
                viewport_height: 582,
              },
              eventName: 'checklist_task_completed',
            },
            (res) => {
              console.log('task-completed response for item-2:', res);
              socket.emit(
                'list-contents',
                {
                  mode: 'normal',
                  token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
                  userId: userID,
                },
                (response) => {
                  console.log(
                    'completed Item2 response:',
                    response[2]?.data?.items?.[1]?.isCompleted
                  );
                  if (response[2]?.data?.items?.[1]?.isCompleted) {
                    setCompleted2(true);
                  }
                }
              );
            }
          );
        }
      );
    }
  };

  useEffect(() => {
    socket.on('connect', () => {
      console.log('✅ connected with socket:', socket.id);
      socket.emit('identity', userID, (response) => {
        console.log('Identity response checklist : ', response);
      });
      socket.emit(
        'list-contents',
        {
          mode: 'normal',
          token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
          userId: userID,
        },
        (response) => {
          console.log('list-contents response:', response);
        }
      );
      socket.emit(
        'create-session',
        {
          userId: userID,
          contentId: 'cm9l4c4jt00h712u75yuwdtdr',
          token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
        },
        (response) => {
          setSessionId(response?.id);
          console.log('session response:', response);
        }
      );
    });

    socket.on('list-contents', (response) => {
      console.log('list-contents-on-event-response : ', response);
    });

    return () => {
      socket.disconnect();
      socket.off('connect');
    };
  }, [userID]);

  useEffect(() => {
    if (sessionId) {
      console.log('sessionId : ', sessionId);
    }
    if (completed2) {
      console.log('completed2 : ', completed2);
    }
  }, [sessionId, completed2]);

  // useEffect(() => {
  //   socket.emit(
  //     'list-contents',
  //     {
  //       mode: 'normal',
  //       token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
  //       userId: userID,
  //     },
  //     (response) => {
  //       console.log(
  //         'completed Item2 response:',
  //         response[2]?.data?.items?.[1]?.isCompleted
  //       );
  //       if (response[2]?.data?.items?.[1]?.isCompleted) {
  //         setCompleted2(true);
  //       }
  //     }
  //   );
  // }, [handleClick]);

  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'transparent',
        height: '100vh',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'white',
          gap: '8px',
          borderRadius: '8px',
        }}
      >
        {DummyChecklist.map((item) => (
          <div
            key={item.name}
            className="primary-font-semibold"
            style={{
              padding: '10px',
              background: '#F0F0F0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              cursor: 'pointer',
              gap: '4px',
              borderRadius: '6px',
              border: '1px solid #d9d9d9',
            }}
            onClick={() => handleClick(item.name, item.description)}
          >
            <span>{item.name}</span>
            <span>{item.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
