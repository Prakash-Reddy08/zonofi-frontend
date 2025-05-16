import {
  dispatch,
  Expanded,
  getActiveChecklistTaskItem,
  getChecklistItemCompleted,
  getChecklistSidebarCompletionStatus,
  getExpandPanelFromHomeScreen,
  getUserId,
  updateActiveChecklistTaskItem,
  updateChecklistSidebarCompletionStatus,
  updateShowChecklistSidebar,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import hash from 'object-hash';
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  onSnapshot,
} from 'firebase/firestore';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  RouteCategoryMap,
} from '@zonofi/shared';

interface StepState {
  id: string;
  isCompleted: boolean;
}

interface ChecklistItemSidebar {
  id: string;
  title: string;
  isCompleted: boolean;
  buttonName: string;
  order: number;
  startCaseName: string;
  imageKey: string;
}

const CHECKLIST_NAV_MAP: Record<
  string,
  { route: string; params: string; openDrawer: 'add' | 'edit' | null }
> = {
  'Review Customer List': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    params: '',
    openDrawer: null,
  },
  'View and Edit Customers': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    params: '',
    openDrawer: 'edit',
  },
  'Add Customer': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    params: '',
    openDrawer: 'add',
  },
  'Review Product List': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    params: '',
    openDrawer: null,
  },
  'View and Edit Products': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    params: '',
    openDrawer: 'edit',
  },
  'Add Product': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    params: '',
    openDrawer: 'add',
  },
  'Generate WABA Link': {
    route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    params: '',
    openDrawer: 'add',
  },
  'Review Campaign List': {
    route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
    params: '',
    openDrawer: null,
  },
};

export const OpenPanelRouteMap: Record<string, Expanded> = {
  [CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST]: 'panel1',
  [CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST]: 'panel2',
  [ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path]: 'panel3',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST]: 'panel4',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS]: 'panel4',
};

export const useChecklistDrawer = () => {
  const userID = useAppSelector(getUserId);
  const [checklistItemSidebar, setChecklistItemSidebar] = useState<any>({});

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
  const [expanded, setExpanded] = useState<Expanded>(() => {
    const openPanel = OpenPanelRouteMap[currentRoute];
    if (openPanel) {
      return openPanel;
    } else {
      return null;
    }
  });

  const [completed, setCompleted] = useState(() => getCompletionPercentage());
  const [activeChecklistItem, setActiveChecklistItem] = useState<string>('');

  const navigate = useNavigate();
  const location = useLocation();
  const currentRoute = location.pathname;

  const updatedCachedChecklistItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  )[userID];
  const udpatedActiveChecklistTaskItem = useAppSelector(
    getActiveChecklistTaskItem
  );
  const expandedPanelHomeScreen = useAppSelector(getExpandPanelFromHomeScreen);

  const handleClose = () => {
    dispatch(updateShowChecklistSidebar(false));
  };

  const handleChange =
    (panel: Expanded) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : null);
    };

  let homeScreenSidebarCompletionStatus = {};

  useEffect(() => {
    console.log('cachedChecklistItems', updatedCachedChecklistItems);
    cachedChecklistItemsSidebar?.[userID]?.forEach(
      (item) =>
        (homeScreenSidebarCompletionStatus = {
          ...homeScreenSidebarCompletionStatus,
          [item?.title]: item?.isCompleted,
        })
    );
  }, [cachedChecklistItemsSidebar]);

  useEffect(() => {
    console.log('routeCategoryMapExists : ', {
      udpatedActiveChecklistTaskItem,
      panel: RouteCategoryMap[udpatedActiveChecklistTaskItem],
    });
    if (
      udpatedActiveChecklistTaskItem &&
      udpatedActiveChecklistTaskItem?.length > 0 &&
      RouteCategoryMap[udpatedActiveChecklistTaskItem]
    ) {
      setExpanded(RouteCategoryMap[udpatedActiveChecklistTaskItem]);
    } else if (
      udpatedActiveChecklistTaskItem?.length === 0 &&
      expandedPanelHomeScreen
    ) {
      dispatch(
        updateActiveChecklistTaskItem(
          getActiveChecklistItemFromPanel(expandedPanelHomeScreen)
        )
      );
      setExpanded(expandedPanelHomeScreen);
    } else {
      setExpanded(null);
    }
  }, [udpatedActiveChecklistTaskItem]);

  useEffect(() => {
    if (udpatedActiveChecklistTaskItem) {
      setActiveChecklistItem(udpatedActiveChecklistTaskItem);
    }
  }, [udpatedActiveChecklistTaskItem]);

  useEffect(() => {
    setCompleted(getCompletionPercentage());
  }, [cachedChecklistItemsSidebar]);

  const getChecklistItemCompletionStatus = (item: any) => {
    switch (item) {
      case 'Build Customer List':
        return updatedCachedChecklistItems
          ?.slice(0, 3)
          ?.every((item) => item?.isCompleted);
      case 'Create Your Digital Catalog':
        return updatedCachedChecklistItems
          ?.slice(3, 6)
          ?.every((item) => item?.isCompleted);
      case 'Set Up WABA':
        return updatedCachedChecklistItems
          ?.slice(6, 8)
          ?.every((item) => item?.isCompleted);
      case 'Launch Your Campaign':
        return updatedCachedChecklistItems
          ?.slice(8, 11)
          ?.every((item) => item?.isCompleted);
      default:
        return false;
    }
  };

  const getActiveChecklistItem = (item: any) => {
    const isActive = activeChecklistItem === item?.title;
    return isActive;
  };

  const getActiveChecklistItemFromPanel = (panel: Expanded) => {
    switch (panel) {
      case 'panel1':
        return updatedCachedChecklistItems
          ?.slice(0, 3)
          ?.find((item) => !item?.isCompleted)?.title;
      case 'panel2':
        return updatedCachedChecklistItems
          ?.slice(3, 6)
          ?.find((item) => !item?.isCompleted)?.title;
      case 'panel3':
        return updatedCachedChecklistItems
          ?.slice(6, 8)
          ?.find((item) => !item?.isCompleted)?.title;
      case 'panel4':
        return updatedCachedChecklistItems
          ?.slice(8, 11)
          ?.find((item) => !item?.isCompleted)?.title;
      default:
        return '';
    }
  };

  const getOpenPanelForHomeScreen = () => {
    return [
      'Review Product List',
      'View and Edit Customers',
      'Add Customer',
    ].includes(
      updatedCachedChecklistItems?.find((item) => !item?.isCompleted)?.title
    )
      ? 'panel1'
      : [
          'Review Product List',
          'View and Edit Products',
          'Add Product',
        ].includes(
          updatedCachedChecklistItems?.find((item) => !item?.isCompleted)?.title
        )
      ? 'panel2'
      : ['Generate WABA Link', 'WABA Sign Up'].includes(
          updatedCachedChecklistItems?.find((item) => !item?.isCompleted)?.title
        )
      ? 'panel3'
      : 'panel4';
  };
  const handleChecklistItemClick = (item: any) => {
    !updatedCachedChecklistItems
      ?.filter((item) => !item?.isCompleted)
      ?.map((item) => item?.title)
      ?.includes(item?.title) &&
      (() => {
        dispatch(updateActiveChecklistTaskItem(item?.title));
        navigate(CHECKLIST_NAV_MAP[item?.title]?.route, {
          state: {
            params: CHECKLIST_NAV_MAP[item?.title]?.params,
            openDrawer: CHECKLIST_NAV_MAP[item?.title]?.openDrawer,
          },
        });
      })();
  };

  console.log(
    'build Customer list completed',
    getChecklistItemCompletionStatus('Build Customer List')
  );

  const path = useLocation().pathname;

  const getChecklistHash = (data: any) => {
    return hash(data);
  };
  const getChecklistItems = async (userId: string) => {
    const checklistRef = collection(
      globalThis.sellerFirebasedb,
      'users',
      userId,
      'checklist'
    );
    const snapshot = await getDocs(checklistRef);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  };

  const updateChecklistItemStatus = async (
    userId: string,
    itemId: string,
    newStatus: string
  ) => {
    const itemRef = doc(
      globalThis.sellerFirebasedb,
      'users',
      userId,
      'checklist',
      itemId
    );
    await updateDoc(itemRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });
  };
  // Fetch and setup real-time listener for checklist items
  useEffect(() => {
    const fetchChecklistData = async () => {
      try {
        // Fetch initial checklist items
        const checklistItems = await getChecklistItems(userID);

        const checklistItemsSorted = checklistItems?.sort((a, b) => {
          return (a as any).order - (b as any).order;
        });

        console.log(
          'checklistTemplateData from useChecklistDrawer: ',
          checklistItemsSorted
        );

        console.log('checklistItems from firebase: ', checklistItemsSorted);

        // Process and update local cache
        const processedItems = processChecklistItems(checklistItemsSorted);
        const newHash = getChecklistHash(processedItems);

        // Update local cache if needed
        const cachedHash = localStorage.getItem('cachedChecklistHash');
        const shouldUpdateCache =
          !cachedHash ||
          (() => {
            try {
              const parsedHash = JSON.parse(cachedHash);
              return newHash !== parsedHash?.[userID];
            } catch (e) {
              console.error('Error parsing cachedChecklistHash:', e);
              return true;
            }
          })() ||
          cachedChecklistItemsSidebar?.[userID]?.length === 0;

        if (shouldUpdateCache) {
          updateLocalCache(processedItems);
        }
      } catch (error) {
        console.error('Error fetching checklist data:', error);
      }
    };

    // Set up real-time listener for checklist items
    const checklistRef = collection(
      globalThis.sellerFirebasedb,
      'users',
      userID,
      'checklist'
    );

    const unsubscribe = onSnapshot(
      checklistRef,
      (snapshot) => {
        const checklistItems = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Process and update local cache
        const processedItems = processChecklistItems(checklistItems)?.sort(
          (a, b) => a?.order - b?.order
        );
        updateLocalCache(processedItems);
      },
      (error) => {
        console.error('Error listening to checklist items:', error);
      }
    );

    // Initial fetch
    fetchChecklistData();

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const updateLocalCache = (processedItems: ChecklistItemSidebar[]) => {
    const hashValue = getChecklistHash(processedItems);

    // Update local state
    setCachedChecklistItemsSidebar({ [userID]: processedItems });
    dispatch(
      updateChecklistSidebarCompletionStatus({ [userID]: processedItems })
    );
    setChecklistItemSidebar(processedItems);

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
  };

  const processChecklistItems = (
    checklistData: any[]
  ): ChecklistItemSidebar[] => {
    if (!checklistData) return [];

    return checklistData?.map((item: any) => {
      // Check for completion status based on existing data
      const isCompleted =
        item.status === 'completed' ||
        stepStates[userID]?.some(
          (step) => step.id === item.id && step.isCompleted
        );

      const buttonName = isCompleted
        ? 'Completed'
        : item?.title?.split(' ')?.slice(0, 2)?.join(' ');

      const startCaseName = _.startCase(item.title);
      const imageKey = startCaseName?.split(' ')?.slice(0, 2)?.join('');

      return {
        id: item?.id,
        title: item?.title,
        isCompleted,
        buttonName,
        order: item?.order,
        startCaseName,
        imageKey,
      };
    });
  };

  const handleTaskCompleted = async (item: ChecklistItemSidebar) => {
    if (!item) return;

    try {
      // Update Firestore document status
      await updateChecklistItemStatus(userID, item?.id, 'completed');

      // Update local state immediately for better UX
      const updatedItems = cachedChecklistItemsSidebar?.[userID]
        ?.map((cachedItem) =>
          cachedItem?.id === item?.id
            ? { ...cachedItem, isCompleted: true, buttonName: 'Completed' }
            : cachedItem
        )
        ?.sort((a, b) => a?.order - b?.order);

      const updatedStepStates = stepStates?.[userID]?.map((step) =>
        step?.id === item?.id ? { ...step, isCompleted: true } : step
      );

      setCachedChecklistItemsSidebar({ [userID]: updatedItems });
      dispatch(
        updateChecklistSidebarCompletionStatus({ [userID]: updatedItems })
      );
      setStepStates({ [userID]: updatedStepStates });
      localStorage.setItem(
        'cachedChecklistItemsSidebar',
        JSON.stringify({ [userID]: updatedItems })
      );
      localStorage.setItem(
        'cachedStepStateSidebar',
        JSON.stringify({ [userID]: updatedStepStates })
      );
    } catch (error) {
      console.error('Error completing task:', error);
    }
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
      ]?.find((item) => item?.title === completedChecklistItems);
      console.log('tobeCompletedChecklistEvent', toBeCompletedChecklistEvent);
      !toBeCompletedChecklistEvent?.isCompleted &&
        (async () => {
          await handleTaskCompleted(toBeCompletedChecklistEvent);
        })();
    }
  }, [completedChecklistItems]);

  return {
    checklistItem: {
      ...checklistItemSidebar,
      data: { items: cachedChecklistItemsSidebar?.[userID] },
    },
    cachedChecklistItemsSidebar: cachedChecklistItemsSidebar?.[userID],
    stepStates: stepStates[userID],
    userID,
    getCompletionPercentage,
    getChecklistItems,
    updateChecklistItemStatus,
    CHECKLIST_NAV_MAP,
    expanded,
    setExpanded,
    completed,
    setCompleted,
    activeChecklistItem,
    setActiveChecklistItem,
    navigate,
    currentRoute,
    updatedCachedChecklistItems,
    udpatedActiveChecklistTaskItem,
    expandedPanelHomeScreen,
    handleClose,
    handleChange,
    homeScreenSidebarCompletionStatus,
    getChecklistItemCompletionStatus,
    getActiveChecklistItem,
    getActiveChecklistItemFromPanel,
    getOpenPanelForHomeScreen,
    handleChecklistItemClick,
  };
};
