import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { io, Socket } from 'socket.io-client';

const USERTOUR_SOCKET_URL = 'https://api.usertour.io';

export const useHome = () => {
  const userID = useAppSelector(getUserId);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [checklistItem, setChecklistItem] = useState<any>({});

  const path = useLocation().pathname;
  const socketRef = useRef<Socket | null>(null);

  const [completedTasks, setCompletedTasks] = useState<any[]>([]);

  const getCompletedTasks =
    checklistItem?.events?.map((e) => e.data?.checklist_task_id) || [];

  const USERTOUR_ENV_TOKEN =
    process.env.NX_APP_ENV === 'QA'
      ? process.env.NX_USERTOUR_ENV_TOKEN_QA
      : process.env.NX_USERTOUR_ENV_TOKEN_PROD;
  // Emit events for previously completed tasks
  const emitChecklistEvents = ({
    socket,
    sessionId,
    checklistItem,
    userID,
    path,
  }: {
    socket: Socket;
    sessionId: string;
    checklistItem: any;
    userID: string;
    path: string;
  }) => {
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
          token: USERTOUR_ENV_TOKEN,
          sessionId,
          eventData,
          eventName: 'checklist_task_clicked',
        });

        socket.emit('track-event', {
          userID,
          token: USERTOUR_ENV_TOKEN,
          sessionId,
          eventData,
          eventName: 'checklist_task_completed',
        });
      }
    });
  };

  useEffect(() => {
    setCompletedTasks((prev) => {
      if (prev !== getCompletedTasks) {
        return getCompletedTasks;
      } else {
        return prev;
      }
    });
  }, [checklistItem]);

  // Initialize socket and create session when component mounts
  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io(USERTOUR_SOCKET_URL);

      socketRef.current.on('connect', () => {
        console.log(
          'Socket /checklist-component connected:',
          socketRef.current?.id
        );

        // Get initial checklist data
        socketRef.current?.emit(
          'list-contents',
          {
            token: USERTOUR_ENV_TOKEN,
            mode: 'normal',
            userId: userID,
          },
          (res) => {
            const checklistData = res?.find(
              (item) => item?.type === 'checklist'
            );

            if (checklistData) {
              setChecklistItem(checklistData);

              // Cache checklist data in localStorage
              const cachedItems = checklistData.data?.items?.map((item) => {
                const isCompleted = checklistData?.events
                  ?.map((e) => e.data?.checklist_task_id)
                  .includes(item?.id);

                const buttonName = checklistData?.events?.find(
                  (event) => event?.data?.checklist_task_id === item?.id
                )
                  ? 'Completed'
                  : item?.name?.split(' ')?.slice(0, 2)?.join(' ');

                const startCaseName = _.startCase(item.name);
                const imageKey = startCaseName
                  ?.split(' ')
                  ?.slice(0, 2)
                  ?.join('');

                return {
                  id: item.id,
                  name: item.name,
                  description: item.description,
                  isCompleted,
                  buttonName,
                  startCaseName,
                  imageKey,
                };
              });

              localStorage.setItem(
                'cachedChecklistItems',
                JSON.stringify(cachedItems)
              );

              const stepState = checklistData.data?.items?.map((item) => {
                const isCompleted = checklistData?.events
                  ?.map((e) => e.data?.checklist_task_id)
                  .includes(item?.id);

                return {
                  id: item.id,
                  isCompleted,
                };
              });

              localStorage.setItem(
                'cachedStepState',
                JSON.stringify(stepState)
              );

              // Create a session once
              socketRef.current?.emit(
                'create-session',
                {
                  userId: userID,
                  contentId: checklistData.contentId,
                  token: USERTOUR_ENV_TOKEN,
                },
                (sessionRes) => {
                  const newSessionId = sessionRes?.id;
                  setSessionId(newSessionId);

                  // Emit checklist_started
                  socketRef.current?.emit(
                    'track-event',
                    {
                      userId: userID,
                      token: USERTOUR_ENV_TOKEN,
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
                        emitChecklistEvents({
                          socket: socketRef.current,
                          sessionId: newSessionId,
                          checklistItem: checklistData,
                          userID,
                          path,
                        });
                      }
                    }
                  );
                }
              );
            }
            console.log('socket list-contents for new checklist: ', res);
            console.log('initial completed task items :', completedTasks);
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
        token: USERTOUR_ENV_TOKEN,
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
            token: USERTOUR_ENV_TOKEN,
            sessionId,
            eventData,
            eventName: 'checklist_task_completed',
          },
          () => {
            // Refresh checklist data to update UI
            socket.emit(
              'list-contents',
              {
                token: USERTOUR_ENV_TOKEN,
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

  return {
    handleUpdate,
    checklistItem,
    sessionId,
    emitChecklistEvents,
  };
};
