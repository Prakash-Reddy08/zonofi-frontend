import {
  dispatch,
  getChecklistItemCompleted,
  getChecklistSidebarCompletionStatus,
  getUserId,
  isSidebarStateChanged,
  updateChecklistItemCompleted,
  updateChecklistSidebarCompletionStatus,
  updateIsSidebarStateChanged,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import _ from 'lodash';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { io, Socket } from 'socket.io-client';
import hash from 'object-hash';
<<<<<<< HEAD

const USERTOUR_SOCKET_URL = 'https://api.usertour.io';
=======
import { getSocket } from '@zonofi/shared';
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3

interface StepState {
  id: string;
  isCompleted: boolean;
}

interface ChecklistItemSidebar {
  id: string;
  name: string;
  description: string;
  isCompleted: boolean;
  buttonName: string;
  startCaseName: string;
  imageKey: string;
}

export const useChecklistDrawer = () => {
  const userID = useAppSelector(getUserId);
  const [sessionId, setSessionId] = useState<string | null>(() => {
    // Try to get sessionId from localStorage on initial render
    const stored = localStorage.getItem('checklistSessionIdSidebar');
    return stored ? JSON.parse(stored)[userID] : null;
  });
  const [checklistItemSidebar, setChecklistItemSidebar] = useState<any>({});

  const isChecklistSidebarStateChanged = useAppSelector(isSidebarStateChanged);
  const completedChecklistItems = useAppSelector(getChecklistItemCompleted);
  const updatedChecklistSidebarItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  );

  // Load cached data from localStorage on initial render
  const [cachedChecklistItemsSidebar, setCachedChecklistItemsSidebar] =
    useState<Record<string, ChecklistItemSidebar[]>>(() => {
      try {
        const cached = localStorage.getItem('cachedChecklistItemsSidebar');
        return cached ? JSON.parse(cached) : {};
      } catch (e) {
        console.error('Error setting the local state: ', e);
        return {};
      }
    });

  const [stepStates, setStepStates] = useState<Record<string, StepState[]>>(
    () => {
      try {
        const cached = localStorage.getItem('cachedStepStateSidebar');
        return cached ? JSON.parse(cached) : {};
      } catch (e) {
        console.error('Error setting step states: ', e);
        return {};
      }
    }
  );

  const path = useLocation().pathname;
  const socketRef = useRef<Socket | null>(null);

  const USERTOUR_ENV_TOKEN =
    process.env.NX_APP_ENV === 'QA'
      ? process.env.NX_USERTOUR_ENV_TOKEN_QA
      : process.env.NX_USERTOUR_ENV_TOKEN_PROD;

  const getChecklistHash = (data: any) => {
    return hash(data);
  };

  // Initialize socket and create session when component mounts
  useEffect(() => {
<<<<<<< HEAD
    // Only initialize socket if not already connected
    if (!socketRef.current) {
      socketRef.current = io(USERTOUR_SOCKET_URL, {
        // Add reconnection options
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });
=======
    console.log('socketRef : ', socketRef.current);
    // Only initialize socket if not already connected
    if (!socketRef.current) {
      console.log('socketRef is null : ', socketRef.current);
      socketRef.current = getSocket();
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3

      socketRef.current.on('connect', () => {
        console.log('Socket connected:', socketRef.current?.id);

        // Immediately use cached data for UI
        if ((cachedChecklistItemsSidebar?.[userID]?.length || 0) > 0) {
          const storedContentId = localStorage.getItem(
            'cachedContentIdSidebar'
          );
          const parsedContentId = storedContentId
            ? JSON.parse(storedContentId)
            : {};

          console.log('cachedContentIdSidebar : ', parsedContentId?.[userID]);

          setChecklistItemSidebar({
            data: { items: cachedChecklistItemsSidebar?.[userID] || [] },
            contentId: parsedContentId?.[userID],
          });
        }

        // Fetch latest data from server
        fetchChecklistData();
      });

      socketRef.current.on('disconnect', () => {
        console.log('Socket disconnected');
      });
    }
<<<<<<< HEAD

    return () => {
      // Don't disconnect the socket when component unmounts
      // We want to maintain the connection between page navigations
    };
=======
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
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
        console.log('response : ', res);
        const checklistData = res?.find(
          (item: any) =>
            item?.type === 'checklist' &&
            item?.name === 'JTBD-ZoGrow-Checklist-1'
        );
        if (!checklistData) return;

        const serverItems = checklistData.data?.items || [];
        const newHash = getChecklistHash(serverItems);
        const cachedHash = localStorage.getItem('cachedChecklistHash');

        // Only update if data has changed or we don't have cached data
        if (
          !cachedHash ||
          (() => {
            try {
              const parsedHash = JSON.parse(cachedHash);
              return newHash !== parsedHash?.[userID];
            } catch (e) {
              console.error('Error parsing cachedChecklistHash:', e);
              return true; // If parsing fails, update the cache
            }
          })() ||
          cachedChecklistItemsSidebar?.[userID]?.length === 0
        ) {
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

  const createNewSession = (checklistData: any) => {
    if (!socketRef.current) return;

    socketRef.current.emit(
      'create-session',
      {
        userId: userID,
        contentId: checklistData?.contentId,
        token: USERTOUR_ENV_TOKEN,
      },
      (sessionRes) => {
        const newSessionId = sessionRes?.id;
        setSessionId(newSessionId);
        localStorage.setItem(
          'checklistSessionIdSidebar',
          JSON.stringify({ [userID]: newSessionId })
        );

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
    console.log('cached checklist item called again : ', checklistData);
    const processedItems = processChecklistItems(checklistData);
    const hashValue = getChecklistHash(processedItems);

    // Update local state
    setCachedChecklistItemsSidebar({ [userID]: processedItems });
    dispatch(
      updateChecklistSidebarCompletionStatus({ [userID]: processedItems })
    );
    setChecklistItemSidebar({
      ...checklistData,
      data: { items: processedItems },
    });

    // Update step states
    const newStepStates = processedItems.map((item) => ({
      id: item.id,
      isCompleted: item.isCompleted,
    }));
    setStepStates({ [userID]: newStepStates });

    // Save to localStorage
    localStorage.setItem(
      'cachedChecklistItemsSidebar',
      JSON.stringify({ [userID]: processedItems })
    );
    localStorage.setItem(
      'cachedStepStateSidebar',
      JSON.stringify({ [userID]: newStepStates })
    );
    localStorage.setItem(
      'cachedChecklistHash',
      JSON.stringify({ [userID]: hashValue })
    );
    localStorage.setItem(
      'cachedContentIdSidebar',
      JSON.stringify({ [userID]: checklistData?.contentId })
    );
  };

  const processChecklistItems = (
    checklistData: any
  ): ChecklistItemSidebar[] => {
    if (!checklistData?.data?.items) return [];

    return checklistData?.data?.items?.map((item: any) => {
      // Check both server events and local step states for completion status
      const isCompleted =
        checklistData.events?.some(
          (e: any) => e.data?.checklist_task_id === item.id
        ) ||
        stepStates[userID]?.some(
          (step) => step.id === item.id && step.isCompleted
        );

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

  const handleTaskCompleted = async (item: ChecklistItemSidebar) => {
    console.log('called handle Task completed with ', item);
    if (!socketRef.current || !sessionId) return;

    // Update local state immediately for better UX
    const updatedItems = cachedChecklistItemsSidebar?.[userID]?.map(
      (cachedItem) =>
        cachedItem?.id === item?.id
          ? { ...cachedItem, isCompleted: true, buttonName: 'Completed' }
          : cachedItem
    );

    const updatedStepStates = stepStates?.[userID]?.map((step) =>
      step?.id === item?.id ? { ...step, isCompleted: true } : step
    );

    setCachedChecklistItemsSidebar({ [userID]: updatedItems });
    dispatch(
      updateChecklistSidebarCompletionStatus({ [userID]: updatedItems })
    );
    setStepStates({ [userID]: updatedStepStates });
    localStorage.setItem(
      'cachedChecklistItems',
      JSON.stringify({ [userID]: updatedItems })
    );
    localStorage.setItem(
      'cachedStepStateSidebar',
      JSON.stringify({ [userID]: updatedStepStates })
    );

    // Prepare event data
    const eventData = {
      checklist_id: checklistItemSidebar?.contentId,
      checklist_version_number: checklistItemSidebar?.sequence,
      checklist_version_id: checklistItemSidebar?.id,
      checklist_task_id: item?.id,
      checklist_task_name: item?.name,
      page_url: `http://localhost:4200${path}`,
      viewport_width: 1920,
      viewport_height: 596,
    };

    // Emit events
<<<<<<< HEAD
    socketRef.current.emit('track-event', {
      userId: userID,
      token: USERTOUR_ENV_TOKEN,
      sessionId,
      eventData,
      eventName: 'checklist_task_completed',
    });

    // Optionally refresh data from server
    fetchChecklistData();
=======
    socketRef.current.emit(
      'track-event',
      {
        userId: userID,
        token: USERTOUR_ENV_TOKEN,
        sessionId,
        eventData,
        eventName: 'checklist_task_completed',
      },
      () => {
        fetchChecklistData();
      }
    );
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
  };

  const getCompletionPercentage = () => {
    return Math.floor(
      ((cachedChecklistItemsSidebar?.[userID]?.filter(
        (item) => item?.isCompleted
      )?.length || 0) /
        (cachedChecklistItemsSidebar?.[userID]?.length || 11)) *
        100
    );
  };

  useEffect(() => {
    if (completedChecklistItems) {
      console.log(
        'list of all checklist events : ',
        updatedChecklistSidebarItems[userID]
      );
      console.log(
        'completed checklist item received : ',
        completedChecklistItems
      );
      const toBeCompletedChecklistEvent = updatedChecklistSidebarItems[
        userID
      ]?.find((item) => item?.name === completedChecklistItems);
      (async () => {
        await handleTaskCompleted(toBeCompletedChecklistEvent);
      })();
    }
  }, [completedChecklistItems]);

  return {
    handleUpdate: handleTaskCompleted,
    checklistItem: {
      ...checklistItemSidebar,
      data: { items: cachedChecklistItemsSidebar?.[userID] },
    },
    sessionId,
    cachedChecklistItemsSidebar: cachedChecklistItemsSidebar?.[userID],
    stepStates: stepStates[userID],
    userID,
    getCompletionPercentage,
  };
};
