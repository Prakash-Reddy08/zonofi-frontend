import {
  dispatch,
  Expanded,
  getActiveChecklistTaskItem,
  getChecklistItemCompleted,
  getChecklistSidebarCompletionStatus,
  getExpandPanelFromHomeScreen,
  getTourDataFromFirbase,
  getUserId,
  updateActiveChecklistTaskItem,
  updateChecklistSidebarCompletionStatus,
  updateIsTourActive,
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
import { updateTourProgress } from '@zonofi/seller-tour-stack';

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

  const completedChecklistItems = useAppSelector(getChecklistItemCompleted);
  const updatedChecklistSidebarItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  );

  const [expanded, setExpanded] = useState<Expanded>(() => {
    const openPanel = OpenPanelRouteMap[currentRoute];
    if (openPanel) {
      return openPanel;
    } else {
      return null;
    }
  });

  const [checklistData, setChecklistData] = useState<ChecklistItemSidebar[]>();
  const [completed, setCompleted] = useState(false);
  const [activeChecklistItem, setActiveChecklistItem] = useState<string>('');

  const navigate = useNavigate();
  const location = useLocation();
  const currentRoute = location.pathname;

  const dataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const udpatedActiveChecklistTaskItem = useAppSelector(
    getActiveChecklistTaskItem
  );
  const expandedPanelHomeScreen = useAppSelector(getExpandPanelFromHomeScreen);

  const processChecklistItems = (
    checklistData: any[]
  ): ChecklistItemSidebar[] => {
    if (!checklistData) return [];

    return checklistData?.map((item: any) => {
      // Check for completion status based on existing data
      const isCompleted = item?.status === 'completed';

      const buttonName = isCompleted
        ? 'Completed'
        : item?.title?.split(' ')?.slice(0, 2)?.join(' ');

      const startCaseName = _.startCase(item?.title);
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

  const handleClose = () => {
    dispatch(updateIsTourActive(false));
  };

  const handleChange =
    (panel: Expanded) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : null);
    };

  let homeScreenSidebarCompletionStatus = {};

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

  const getChecklistItemCompletionStatus = (item: any) => {
    switch (item) {
      case 'Build Customer List':
        return checklistData?.slice(0, 3)?.every((item) => item?.isCompleted);
      case 'Create Your Digital Catalog':
        return checklistData?.slice(3, 6)?.every((item) => item?.isCompleted);
      case 'Set Up WABA':
        return checklistData?.slice(6, 8)?.every((item) => item?.isCompleted);
      case 'Launch Your Campaign':
        return checklistData?.slice(8, 11)?.every((item) => item?.isCompleted);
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
        return checklistData?.slice(0, 3)?.find((item) => !item?.isCompleted)
          ?.title;
      case 'panel2':
        return checklistData?.slice(3, 6)?.find((item) => !item?.isCompleted)
          ?.title;
      case 'panel3':
        return checklistData?.slice(6, 8)?.find((item) => !item?.isCompleted)
          ?.title;
      case 'panel4':
        return checklistData?.slice(8, 11)?.find((item) => !item?.isCompleted)
          ?.title;
      default:
        return '';
    }
  };

  const handleChecklistItemClick = (item: any) => {
    !checklistData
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

  const handleTaskCompleted = async (item: ChecklistItemSidebar) => {
    if (!item) return;

    try {
      updateTourProgress(item?.id);
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const getCompletionPercentage = () => {
    return 0;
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

  useEffect(() => {
    if (dataFromFirebase) {
      setChecklistData(processChecklistItems(dataFromFirebase));
    }
  }, [dataFromFirebase]);

  console.log('checklistData: ', checklistData);

  return {
    expanded,
    completed,
    navigate,
    checklistData,
    handleClose,
    handleChange,
    getChecklistItemCompletionStatus,
    getActiveChecklistItem,
    handleChecklistItemClick,
  };
};
