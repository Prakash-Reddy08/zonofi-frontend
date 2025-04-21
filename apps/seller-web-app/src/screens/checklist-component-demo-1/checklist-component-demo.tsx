import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useLocation } from 'react-router-dom';

const SOCKET_URL = 'https://api.usertour.io';
export const ChecklistComponentDemo = () => {
  const userID = useAppSelector(getUserId);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [checklistItem, setChecklistItem] = useState<any>({});

  const path = useLocation().pathname;
  const socketRef = useRef<Socket | null>(null);

  // Emit events for previously completed tasks
  const emitChecklistEvents = (
    socket,
    sessionId,
    checklistItem,
    userID,
    path
  ) => {
    const completedTasks =
      checklistItem?.events?.map((e) => e.data?.checklist_task_id) || [];

    // Emit existing completed tasks
    checklistItem?.data?.items?.forEach((task) => {
      if (completedTasks.includes(task.id)) {
        const eventData = {
          checklist_id: checklistItem?.contentId,
          checklist_version_number: checklistItem?.sequence,
          checklist_version_id: checklistItem?.id,
          checklist_task_id: task?.id,
          checklist_task_name: task?.name,
          page_url: `http://localhost:4200${path}`,
          viewport_width: 1920,
          viewport_height: 596,
        };

        socket.emit('track-event', {
          userID,
          token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
          sessionId,
          eventData,
          eventName: 'checklist_task_clicked',
        });

        socket.emit('track-event', {
          userID,
          token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
          sessionId,
          eventData,
          eventName: 'checklist_task_completed',
        });
      }
    });
  };

  // Initialize socket and create session when component mounts
  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io(SOCKET_URL);

      socketRef.current.on('connect', () => {
        console.log(
          'Socket /checklist-component connected:',
          socketRef.current?.id
        );

        // Get initial checklist data
        socketRef.current?.emit(
          'list-contents',
          {
            token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
            mode: 'normal',
            userId: userID,
          },
          (res) => {
            const checklistData = res?.find(
              (item) => item?.type === 'checklist'
            );

            if (checklistData) {
              setChecklistItem(checklistData);

              // Create a session once
              socketRef.current?.emit(
                'create-session',
                {
                  userId: userID,
                  contentId: checklistData.contentId,
                  token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
                },
                (sessionRes) => {
                  const newSessionId = sessionRes?.id;
                  setSessionId(newSessionId);

                  // Emit checklist_started
                  socketRef.current?.emit(
                    'track-event',
                    {
                      userId: userID,
                      token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
                      sessionId: newSessionId,
                      eventData: {
                        checklist_id: checklistData?.contentId,
                        checklist_name: checklistData?.name,
                      },
                      eventName: 'checklist_started',
                    },
                    (eventRes) => {
                      console.log('checklist-started log : ', eventRes);

                      // Emit events for previously completed tasks
                      if (
                        checklistData.events &&
                        checklistData.events.length > 0
                      ) {
                        emitChecklistEvents(
                          socketRef.current,
                          newSessionId,
                          checklistData,
                          userID,
                          path
                        );
                      }
                    }
                  );
                }
              );
            }
            console.log('socket list-contents for new checklist: ', res);
            console.log('checklistData: ', checklistData);
          }
        );
      });
    }

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [userID, path]);

  // Handle task click/completion
  const handleUpdate = (item: any) => {
    const socket = socketRef.current;
    if (!socket || !sessionId) return;

    // Only emit events for the newly clicked task
    const eventData = {
      checklist_id: checklistItem?.contentId,
      checklist_version_number: checklistItem?.sequence,
      checklist_version_id: checklistItem?.id,
      checklist_name: checklistItem?.name,
      checklist_task_id: item?.id,
      checklist_task_name: item?.name,
      page_url: `http://localhost:4200${path}`,
      viewport_width: 1920,
      viewport_height: 596,
    };

    // Emit checklist_task_clicked for new task
    socket.emit(
      'track-event',
      {
        userId: userID,
        token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
        sessionId,
        eventData,
        eventName: 'checklist_task_clicked',
      },
      () => {
        // Emit checklist_task_completed for new task
        socket.emit(
          'track-event',
          {
            userId: userID,
            token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
            sessionId,
            eventData,
            eventName: 'checklist_task_completed',
          },
          () => {
            // Refresh checklist data to update UI
            socket.emit(
              'list-contents',
              {
                token: process.env.NX_USERTOUR_ENV_TOKEN_QA,
                mode: 'normal',
                userId: userID,
              },
              (res) => {
                console.log('Latest Updated List-Contents : ', res);
                const updated = res?.find((item) => item?.type === 'checklist');
                if (updated) setChecklistItem(updated);
              }
            );
          }
        );
      }
    );
  };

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
        }}
      >
        {checklistItem?.data?.items?.map((item, idx) => {
          const isCompleted = checklistItem?.events
            ?.map((e) => e.data?.checklist_task_id)
            .includes(item?.id);
          const buttonName = checklistItem?.events?.find(
            (event) => event?.data?.checklist_task_id === item?.id
          )
            ? 'Completed'
            : item?.name?.split(' ')?.slice(0, 2)?.join(' ');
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
              key={item?.id}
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
                    background: isCompleted
                      ? '#2ABB7F'
                      : 'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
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
                  onClick={() => handleUpdate(item)}
                >
                  {buttonName}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
