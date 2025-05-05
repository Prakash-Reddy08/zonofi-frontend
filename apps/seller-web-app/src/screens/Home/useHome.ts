// import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
// import { ALL_ROUTES, CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
// import _ from 'lodash';
// import { useEffect, useRef, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { io, Socket } from 'socket.io-client';
// import hash from 'object-hash';

// const USERTOUR_SOCKET_URL = 'https://api.usertour.io';

// interface StepState {
//   id: string;
//   isCompleted: boolean;
// }

// export const useHome = () => {
//   const userID = useAppSelector(getUserId);
//   const [sessionId, setSessionId] = useState<string | null>(null);
//   const [checklistItem, setChecklistItem] = useState<any>({});

//   const [cachedChecklistItems, setCachedChecklistItems] = useState<any[]>(
//     () => {
//       try {
//         return JSON.parse(localStorage.getItem('cachedChecklistItems'));
//       } catch (e) {
//         console.error('error setting the local state : ', e);
//         return [];
//       }
//     }
//   );
//   const [stepStates, setStepStates] = useState<StepState[]>([]);

//   const path = useLocation().pathname;
//   const socketRef = useRef<Socket | null>(null);

//   const navigate = useNavigate();

//   const [completedTasks, setCompletedTasks] = useState<any[]>([]);

//   const getCompletedTasks =
//     checklistItem?.events?.map((e) => e.data?.checklist_task_id) || [];

//   const USERTOUR_ENV_TOKEN =
//     process.env.NX_APP_ENV === 'QA'
//       ? process.env.NX_USERTOUR_ENV_TOKEN_QA
//       : process.env.NX_USERTOUR_ENV_TOKEN_PROD;

//   const RedirectChecklistRoutes = {
//     'Build Customer List': {
//       route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
//       action: false,
//     },
//     'Manage Catalogue Listing': {
//       route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
//       action: false,
//     },
//     'Setup WABA': {
//       route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
//       action: false,
//     },
//     'Publish Campaign': {
//       route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
//       action: true,
//     },
//   };

//   const getChecklistHash = (data: any) => {
//     return hash(data);
//   };
//   // Emit events for previously completed tasks
//   const emitChecklistEvents = ({
//     socket,
//     sessionId,
//     checklistItem,
//     userID,
//     path,
//   }: {
//     socket: Socket;
//     sessionId: string;
//     checklistItem: any;
//     userID: string;
//     path: string;
//   }) => {
//     // Emit existing completed tasks
//     checklistItem?.data?.items?.forEach((task) => {
//       if (completedTasks.includes(task.id)) {
//         const eventData = {
//           checklist_id: checklistItem?.contentId,
//           checklist_version_number: checklistItem?.sequence,
//           checklist_version_id: checklistItem?.id,
//           checklist_task_id: task?.id,
//           checklist_task_name: task?.name,
//           page_url: `http://localhost:4200${path}`,
//           viewport_width: 1920,
//           viewport_height: 596,
//         };

//         socket.emit('track-event', {
//           userID,
//           token: USERTOUR_ENV_TOKEN,
//           sessionId,
//           eventData,
//           eventName: 'checklist_task_clicked',
//         });

//         socket.emit('track-event', {
//           userID,
//           token: USERTOUR_ENV_TOKEN,
//           sessionId,
//           eventData,
//           eventName: 'checklist_task_completed',
//         });
//       }
//     });
//   };

//   useEffect(() => {
//     setCompletedTasks(getCompletedTasks);
//   }, [checklistItem]);

//   // Initialize socket and create session when component mounts
//   useEffect(() => {
//     if (!socketRef.current) {
//       socketRef.current = io(USERTOUR_SOCKET_URL);

//       socketRef.current.on('connect', () => {
//         console.log(
//           'Socket /checklist-component connected:',
//           socketRef.current?.id
//         );

//         const cachedChecklistItems = localStorage.getItem(
//           'cachedChecklistItems'
//         );
//         const cachedStepState = localStorage.getItem('cachedStepState');

//         const hasCachedChecklist = cachedChecklistItems && cachedStepState;

//         if (hasCachedChecklist) {
//           // Use cached data immediately
//           try {
//             const cachedData = JSON.parse(cachedChecklistItems);
//             const checklist = {
//               data: {
//                 items: cachedData,
//               },
//               events: [], // Optionally parse and load from other cached data if needed
//             };
//             setChecklistItem(checklist);
//           } catch (err) {
//             console.error('Failed to parse cached checklist data:', err);
//           }
//         }

//         // Get initial checklist data
//         socketRef.current?.emit(
//           'list-contents',
//           {
//             token: USERTOUR_ENV_TOKEN,
//             mode: 'normal',
//             userId: userID,
//           },
//           (res) => {
//             const checklistData = res?.find(
//               (item) => item?.type === 'checklist'
//             );

//             if (checklistData) {
//               const newItems = checklistData.data?.items || [];
//               const newHash = getChecklistHash(newItems);
//               const cachedHash = localStorage.getItem('cachedChecklistHash');
//               if (newHash !== cachedHash) {
//                 console.log('[Checklist] Updating cache due to hash mismatch.');
//                 cacheChecklistLocally(checklistData);
//                 setChecklistItem(checklistData);

//                 // Cache checklist data in localStorage
//                 const cachedItems = checklistData.data?.items?.map((item) => {
//                   const isCompleted = checklistData?.events
//                     ?.map((e) => e.data?.checklist_task_id)
//                     .includes(item?.id);

//                   const buttonName = checklistData?.events?.find(
//                     (event) => event?.data?.checklist_task_id === item?.id
//                   )
//                     ? 'Completed'
//                     : item?.name?.split(' ')?.slice(0, 2)?.join(' ');

//                   const startCaseName = _.startCase(item.name);
//                   const imageKey = startCaseName
//                     ?.split(' ')
//                     ?.slice(0, 2)
//                     ?.join('');

//                   return {
//                     id: item.id,
//                     name: item.name,
//                     description: item.description,
//                     isCompleted,
//                     buttonName,
//                     startCaseName,
//                     imageKey,
//                   };
//                 });

//                 localStorage.setItem(
//                   'cachedChecklistItems',
//                   JSON.stringify(cachedItems)
//                 );

//                 const stepState = checklistData.data?.items?.map((item) => {
//                   const isCompleted = checklistData?.events
//                     ?.map((e) => e.data?.checklist_task_id)
//                     .includes(item?.id);

//                   return {
//                     id: item.id,
//                     isCompleted,
//                   };
//                 });

//                 localStorage.setItem(
//                   'cachedStepState',
//                   JSON.stringify(stepState)
//                 );

//                 // Create a session once
//                 socketRef.current?.emit(
//                   'create-session',
//                   {
//                     userId: userID,
//                     contentId: checklistData.contentId,
//                     token: USERTOUR_ENV_TOKEN,
//                   },
//                   (sessionRes) => {
//                     const newSessionId = sessionRes?.id;
//                     setSessionId(newSessionId);

//                     // Emit checklist_started
//                     socketRef.current?.emit(
//                       'track-event',
//                       {
//                         userId: userID,
//                         token: USERTOUR_ENV_TOKEN,
//                         sessionId: newSessionId,
//                         eventData: {
//                           checklist_id: checklistData?.contentId,
//                           checklist_name: checklistData?.name,
//                         },
//                         eventName: 'checklist_started',
//                       },
//                       (eventRes) => {
//                         console.log('checklist-started log : ', eventRes);

//                         // Emit events for previously completed tasks
//                         if (
//                           checklistData.events &&
//                           checklistData.events.length > 0
//                         ) {
//                           emitChecklistEvents({
//                             socket: socketRef.current,
//                             sessionId: newSessionId,
//                             checklistItem: checklistData,
//                             userID,
//                             path,
//                           });
//                         }
//                       }
//                     );
//                   }
//                 );
//               }
//               console.log('socket list-contents for new checklist: ', res);
//               console.log('initial completed task items :', completedTasks);
//             } else {
//               console.log('[Checklist] Skipping update – data unchanged.');
//             }
//           }
//         );
//       });
//     }

//     return () => {
//       socketRef.current?.disconnect();
//       socketRef.current = null;
//     };
//   }, [userID, path]);

//   const cacheChecklistLocally = (checklistData: any) => {
//     const cachedItems = checklistData.data?.items?.map((item) => {
//       const isCompleted = checklistData?.events
//         ?.map((e) => e.data?.checklist_task_id)
//         .includes(item?.id);

//       const buttonName = checklistData?.events?.find(
//         (event) => event?.data?.checklist_task_id === item?.id
//       )
//         ? 'Completed'
//         : item?.name?.split(' ')?.slice(0, 2)?.join(' ');

//       const startCaseName = _.startCase(item.name);
//       const imageKey = startCaseName?.split(' ')?.slice(0, 2)?.join('');

//       return {
//         id: item.id,
//         name: item.name,
//         description: item.description,
//         isCompleted,
//         buttonName,
//         startCaseName,
//         imageKey,
//       };
//     });
//     const hashValue = getChecklistHash(cachedItems);

//     localStorage.setItem('cachedChecklistItems', JSON.stringify(cachedItems));
//     setCachedChecklistItems(cachedItems);
//     localStorage.setItem('cachedChecklistHash', hashValue);

//     const stepState = checklistData.data?.items?.map((item) => {
//       const isCompleted = checklistData?.events
//         ?.map((e) => e.data?.checklist_task_id)
//         .includes(item?.id);

//       return {
//         id: item.id,
//         isCompleted,
//       };
//     });

//     localStorage.setItem('cachedStepState', JSON.stringify(stepState));
//     setStepStates(stepState);
//   };

//   // Handle task click/completion
//   const handleUpdate = async (item: any) => {
//     const socket = socketRef.current;
//     if (!socket || !sessionId) return;

//     // Only emit events for the newly clicked task
//     const eventData = {
//       checklist_id: checklistItem?.contentId,
//       checklist_version_number: checklistItem?.sequence,
//       checklist_version_id: checklistItem?.id,
//       checklist_name: checklistItem?.name,
//       checklist_task_id: item?.id,
//       checklist_task_name: item?.name,
//       page_url: `http://localhost:4200${path}`,
//       viewport_width: 1920,
//       viewport_height: 596,
//     };

//     emitChecklistEvents({
//       socket: socketRef.current,
//       sessionId: sessionId,
//       checklistItem: checklistItem,
//       userID,
//       path,
//     });
//     // Emit checklist_task_clicked for new task
//     socket.emit(
//       'track-event',
//       {
//         userId: userID,
//         token: USERTOUR_ENV_TOKEN,
//         sessionId,
//         eventData,
//         eventName: 'checklist_task_clicked',
//       },
//       () => {
//         // Emit checklist_task_completed for new task
//         socket.emit(
//           'track-event',
//           {
//             userId: userID,
//             token: USERTOUR_ENV_TOKEN,
//             sessionId,
//             eventData,
//             eventName: 'checklist_task_completed',
//           },
//           () => {
//             // Refresh checklist data to update UI
//             socket.emit(
//               'list-contents',
//               {
//                 token: USERTOUR_ENV_TOKEN,
//                 mode: 'normal',
//                 userId: userID,
//               },
//               (res) => {
//                 console.log(
//                   `Latest Updated List-Contents after task completed: ${item?.name}`,
//                   res
//                 );
//                 const updated = res?.find((item) => item?.type === 'checklist');
//                 if (updated) {
//                   cacheChecklistLocally(updated);
//                   setChecklistItem(updated);
//                 }
//                 navigate(RedirectChecklistRoutes[item?.startCaseName]?.route, {
//                   state: {
//                     action:
//                       RedirectChecklistRoutes[item?.startCaseName]?.action,
//                   },
//                 });
//               }
//             );
//           }
//         );
//       }
//     );
//   };

//   return {
//     handleUpdate,
//     checklistItem,
//     sessionId,
//     emitChecklistEvents,
//     cachedChecklistItems,
//     setCachedChecklistItems,
//     stepStates,
//     setStepStates,
//     userID,
//   };
// };

import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import _ from 'lodash';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { io, Socket } from 'socket.io-client';
import hash from 'object-hash';

const USERTOUR_SOCKET_URL = 'https://api.usertour.io';

interface StepState {
  id: string;
  isCompleted: boolean;
}

interface ChecklistItem {
  id: string;
  name: string;
  description: string;
  isCompleted: boolean;
  buttonName: string;
  startCaseName: string;
  imageKey: string;
}

export const useHome = () => {
  const userID = useAppSelector(getUserId);
  const [sessionId, setSessionId] = useState<string | null>(() => {
    // Try to get sessionId from localStorage on initial render
    return localStorage.getItem('checklistSessionId');
  });
  const [checklistItem, setChecklistItem] = useState<any>({});
  const [flowData, setFlowData] = useState<Record<string, any>>({});

  // Load cached data from localStorage on initial render
  const [cachedChecklistItems, setCachedChecklistItems] = useState<
    ChecklistItem[]
  >(() => {
    try {
      const cached = localStorage.getItem('cachedChecklistItems');
      return cached ? JSON.parse(cached) : [];
    } catch (e) {
      console.error('Error setting the local state: ', e);
      return [];
    }
  });

  const [stepStates, setStepStates] = useState<StepState[]>(() => {
    try {
      const cached = localStorage.getItem('cachedStepState');
      return cached ? JSON.parse(cached) : [];
    } catch (e) {
      console.error('Error setting step states: ', e);
      return [];
    }
  });

  const path = useLocation().pathname;
  const socketRef = useRef<Socket | null>(null);
  const navigate = useNavigate();

  const USERTOUR_ENV_TOKEN =
    process.env.NX_APP_ENV === 'QA'
      ? process.env.NX_USERTOUR_ENV_TOKEN_QA
      : process.env.NX_USERTOUR_ENV_TOKEN_PROD;

  const RedirectChecklistRoutes = {
    'Build Customer List': {
      route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
      action: false,
    },
    'Manage Catalogue Listing': {
      route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
      action: false,
    },
    'Setup WABA': {
      route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
      action: false,
    },
    'Publish Campaign': {
      route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
      action: true,
    },
  };

  const getChecklistHash = (data: any) => {
    return hash(data);
  };

  // Initialize socket and create session when component mounts
  useEffect(() => {
    // Only initialize socket if not already connected
    if (!socketRef.current) {
      socketRef.current = io(USERTOUR_SOCKET_URL, {
        // Add reconnection options
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      socketRef.current.on('connect', () => {
        console.log('Socket connected:', socketRef.current?.id);

        // Immediately use cached data for UI
        if (cachedChecklistItems.length > 0) {
          setChecklistItem({
            data: { items: cachedChecklistItems },
            contentId: localStorage.getItem('cachedContentId'),
          });
        }

        // Fetch latest data from server
        fetchChecklistData();
      });

      socketRef.current.on('disconnect', () => {
        console.log('Socket disconnected');
      });
    }

    return () => {
      // Don't disconnect the socket when component unmounts
      // We want to maintain the connection between page navigations
    };
  }, [userID]);

  const fetchChecklistData = () => {
    if (!socketRef.current) return;

    socketRef.current.emit(
      'list-contents',
      {
        token: USERTOUR_ENV_TOKEN,
        mode: 'normal',
        userId: userID,
      },
      (res) => {
        const checklistData = res?.find(
          (item: any) =>
            item?.type === 'checklist' &&
            item?.name === 'usertour-qa-test-checklist'
        );

<<<<<<< HEAD
        const allFlowData = res
          ?.filter((item: any) => item?.type === 'flow')
          ?.find((flow) => flow?.name === 'Build Customer List')?.steps?.[0];

        setFlowData({ 'Build Customer List': allFlowData });

=======
>>>>>>> fa5618f43c (changes)
        if (!checklistData) return;

        const serverItems = checklistData.data?.items || [];
        const newHash = getChecklistHash(serverItems);
        const cachedHash = localStorage.getItem('cachedChecklistHash');

        // Only update if data has changed or we don't have cached data
        if (newHash !== cachedHash || cachedChecklistItems.length === 0) {
          console.log('[Checklist] Updating cache with new data');
          updateLocalCache(checklistData);
        } else {
          console.log('[Checklist] Using existing cached data');
        }

        // Ensure we have a valid session
        if (!sessionId) {
          createNewSession(checklistData);
        }
      }
    );
  };

<<<<<<< HEAD
  const handleStartFlow = () => {
    const socket = socketRef.current;
    if (!socket || !sessionId) return;

    socket.emit(
      'track-event',
      {
        userId: userID,
        token: USERTOUR_ENV_TOKEN,
        sessionId: sessionId,
        eventData: {
          flow_start_reason: 'action',
          page_url: 'http://localhost:4200/admin/home',
          viewport_width: 1745,
          viewport_height: 522,
        },
        eventName: 'flow_started',
      },
      (res) => {
        console.log('start flow Called : ', res);
      }
    );
  };

=======
>>>>>>> fa5618f43c (changes)
  // Initialize socket and create session when component mounts
  useEffect(() => {
    // Only initialize socket if not already connected
    if (!socketRef.current) {
      socketRef.current = io(USERTOUR_SOCKET_URL, {
        // Add reconnection options
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      socketRef.current.on('connect', () => {
        console.log('Socket connected:', socketRef.current?.id);

        // Immediately use cached data for UI
        if (cachedChecklistItems.length > 0) {
          setChecklistItem({
            data: { items: cachedChecklistItems },
            contentId: localStorage.getItem('cachedContentId'),
          });
        }

        // Fetch latest data from server
        fetchChecklistData();
      });

      socketRef.current.on('disconnect', () => {
        console.log('Socket disconnected');
      });
    }

    return () => {
      // Don't disconnect the socket when component unmounts
      // We want to maintain the connection between page navigations
    };
  }, [userID]);

  const createNewSession = (checklistData: any) => {
    if (!socketRef.current) return;

    socketRef.current.emit(
      'create-session',
      {
        userId: userID,
        contentId: checklistData.contentId,
        token: USERTOUR_ENV_TOKEN,
      },
      (sessionRes) => {
        const newSessionId = sessionRes?.id;
        setSessionId(newSessionId);
        localStorage.setItem('checklistSessionId', newSessionId);

        // Emit checklist_started event
        socketRef.current?.emit('track-event', {
          userId: userID,
          token: USERTOUR_ENV_TOKEN,
          sessionId: newSessionId,
          eventData: {
            checklist_id: checklistData?.contentId,
            checklist_name: checklistData?.name,
          },
          eventName: 'checklist_started',
        });
      }
    );
  };

  const updateLocalCache = (checklistData: any) => {
    const processedItems = processChecklistItems(checklistData);
    const hashValue = getChecklistHash(processedItems);

    // Update local state
    setCachedChecklistItems(processedItems);
    setChecklistItem({
      ...checklistData,
      data: { items: processedItems },
    });

    // Update step states
    const newStepStates = processedItems.map((item) => ({
      id: item.id,
      isCompleted: item.isCompleted,
    }));
    setStepStates(newStepStates);

    // Save to localStorage
    localStorage.setItem(
      'cachedChecklistItems',
      JSON.stringify(processedItems)
    );
    localStorage.setItem('cachedStepState', JSON.stringify(newStepStates));
    localStorage.setItem('cachedChecklistHash', hashValue);
    localStorage.setItem('cachedContentId', checklistData.contentId);
  };

  const processChecklistItems = (checklistData: any): ChecklistItem[] => {
    if (!checklistData?.data?.items) return [];

    return checklistData.data.items.map((item: any) => {
      // Check both server events and local step states for completion status
      const isCompleted =
        checklistData.events?.find(
          (e: any) =>
            e.data?.checklist_task_id === item.id &&
            e.event?.codeName === 'checklist_task_completed'
        ) || stepStates.some((step) => step.id === item.id && step.isCompleted);

      const buttonName = isCompleted
        ? 'Completed'
        : item?.name?.split(' ')?.slice(0, 2)?.join(' ');

      const startCaseName = _.startCase(item.name);
      const imageKey = startCaseName?.split(' ')?.slice(0, 2)?.join('');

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
  };

  const handleUpdate = async (item: ChecklistItem) => {
    if (!socketRef.current || !sessionId) return;

    // Update local state immediately for better UX
    const updatedItems = cachedChecklistItems.map((cachedItem) =>
      cachedItem.id === item.id
        ? { ...cachedItem, isCompleted: true, buttonName: 'Completed' }
        : cachedItem
    );

    const updatedStepStates = stepStates.map((step) =>
      step.id === item.id ? { ...step, isCompleted: true } : step
    );

    setCachedChecklistItems(updatedItems);
    setStepStates(updatedStepStates);
    localStorage.setItem('cachedChecklistItems', JSON.stringify(updatedItems));
    localStorage.setItem('cachedStepState', JSON.stringify(updatedStepStates));

    // Prepare event data
    const eventData = {
      checklist_id: checklistItem?.contentId,
      checklist_version_number: checklistItem?.sequence,
      checklist_version_id: checklistItem?.id,
      checklist_task_id: item.id,
      checklist_task_name: item.name,
      page_url: `http://localhost:4200${path}`,
      viewport_width: 1920,
      viewport_height: 596,
    };

    // Emit events
    socketRef.current.emit(
      'track-event',
      {
        userId: userID,
        token: USERTOUR_ENV_TOKEN,
        sessionId,
        eventData,
        eventName: 'checklist_task_clicked',
      },
      () => {
        fetchChecklistData();
<<<<<<< HEAD
        if (flowData) {
          const BuildCustomerFlowData = flowData.find(
            (flow) => flow?.name === 'Build Customer List'
          );
          if (BuildCustomerFlowData) {
            handleStartFlow();
          }
        }
=======
>>>>>>> fa5618f43c (changes)
      }
    );

    // Optionally refresh data from server
    fetchChecklistData();

    // Navigate to the appropriate route
    if (item.startCaseName in RedirectChecklistRoutes) {
      navigate(RedirectChecklistRoutes[item.startCaseName].route, {
        state: {
          action: RedirectChecklistRoutes[item.startCaseName].action,
          socketRef: socketRef,
        },
      });
    }
  };

  return {
    handleUpdate,
    checklistItem: { ...checklistItem, data: { items: cachedChecklistItems } },
    sessionId,
    cachedChecklistItems,
    stepStates,
    userID,
  };
};
