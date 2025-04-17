// ⛔ Don't import Socket from 'dgram'
import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useEffect, useRef } from 'react';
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

  useEffect(() => {
    usertour.identify(userID, { name: 'dgjdg' });
  }, [userID]);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('✅ connected with socket:', socket.id);
      socket.emit('identity', userID, (response) => {
        console.log('Identity response:', response);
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
    });

    return () => {
      socket.disconnect();
      socket.off('connect');
    };
  }, [userID]);

  const handleClick = (name: string, description: string) => {
    console.log('Clicked:', name);

    if (name === 'Item4') {
      socket.emit(
        'track-event',
        {
          userId: userID,
          token: 'cm93rer4908wdvqhtn1j2tcja',
          sessionId: 'cm9l5bjhi05gerjoc3f5d50pk',
          eventData: {
            checklist_id: 'cm9l4c4jt00h712u75yuwdtdr',
            checklist_version_number: 5,
            checklist_version_id: 'cm9l72gis00hl12u7utmfket0',
            checklist_name: 'demo-checklist-1',
            checklist_task_id: 'f8d81c09-0d44-447a-ab8b-ff6f69e46656',
            checklist_task_name: name,
            page_url: 'http://localhost:4200/checklist-demo',
            viewport_width: window.innerWidth,
            viewport_height: window.innerHeight,
          },
          eventName: 'checklist_task_completed',
        },
        (response) => {
          console.log('📩 response track-event for item-2:', response);
        }
      );
    }
  };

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
