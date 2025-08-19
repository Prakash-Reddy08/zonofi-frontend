import {
  dispatch,
  getActiveChecklistItemIndex,
  getCurrentStepId,
  getJTBDDataFromFirebase,
  getJTBDEvents,
  getTourDataFromFirbase,
  getWorkspaceId,
  updateActiveChecklistItemIndex,
  updateActiveTourModuleIndex,
  updateActiveTourTooltipIndex,
  updateCurrentJTBDEvent,
  updateCurrentStepId,
  updateCurrentTooltipId,
  updateCurrentTooltipIndex,
  updateCurrentTourId,
  updateIsJTBDTourActive,
  updateIsTourActive,
  useAppSelector,
  useFetchEventsMutation,
} from '@zonofi/seller-rtk-store';
import { getTourProgress } from '@zonofi/seller-tour-stack';
import { CFA_COMMERCE_APP_ROUTES, SHARED_PNGS } from '@zonofi/shared';
import { CHECKLIST_NAV_MAP } from 'apps/seller-web-app/src/navigation/sidebar/helpers/checklist-nav-map';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface JtbdHighlight {
  heading: string;
  description: string;
  imageClass: string;
  imageUrl: string;
  status: Status;
  btnText: string;
  pending?: boolean;
  onBtnClick: () => void;
}

type Status = 'in-progress' | 'not-started' | 'completed';

export const useJTBDScreen = () => {
  const navigate = useNavigate();
  const currentStepId = useAppSelector(getCurrentStepId);
  const workspaceId = useAppSelector(getWorkspaceId);
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);
  const tourData = useAppSelector(getTourDataFromFirbase);
  const jtbdEvents = useAppSelector(getJTBDEvents);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const [fetchEventReq] = useFetchEventsMutation();

  const campaignJtbdClick = () => {
    getTourProgress()?.then((res) => {
      dispatch(updateCurrentTourId('user_tour'));
      dispatch(updateIsTourActive(true));
      dispatch(updateActiveChecklistItemIndex(1));
      dispatch(updateActiveTourTooltipIndex(0));
      dispatch(updateActiveTourModuleIndex(0));
      console.log('activeChecklistItemIndex : ', activeChecklistItemIndex);
      const activeChecklistItem = tourData.find((item) => item?.order === 1);
      navigate(CHECKLIST_NAV_MAP[activeChecklistItem?.title]?.route, {
        state: {
          params: CHECKLIST_NAV_MAP[activeChecklistItem?.title]?.params,
        },
      });
    });
  };

  const orderManagementJtbdClick = () => {
    const allItems = jtbdDataFromFirebase?.[0]?.groups.flatMap(
      (group) => group.items,
    );
    const item = allItems.find((item) => item.stepId === currentStepId);
    dispatch(updateCurrentTourId('order_management'));
    dispatch(updateCurrentTooltipIndex(0));
    dispatch(updateIsJTBDTourActive(true));
    if (item?.navigateUrl) {
      navigate(item?.navigateUrl);
    } else {
      dispatch(updateCurrentJTBDEvent('view-products'));
      dispatch(updateCurrentStepId('view-products'));
      dispatch(updateCurrentTooltipId('view-products'));
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
    }
  };

  const JTBD_HIGHLIGHTS: JtbdHighlight[] = [
    {
      heading: 'Launch Smart Campaigns with AI Conversations',
      description:
        'Send bulk messages, do follow-ups and reply queries with Order Now button on WhatsApp.',
      imageClass: 'card3-image',
      imageUrl: SHARED_PNGS.SmartCampaignsImage,
      btnText: 'View',
      status: tourData?.every((item) => item?.status === 'completed')
        ? 'completed'
        : tourData?.every((item) => item?.status === 'pending')
          ? 'not-started'
          : 'in-progress',
      onBtnClick: campaignJtbdClick,
    },
    {
      heading: 'Capture Orders Directly from Your Whatsapp Store',
      description:
        'Show complete catalogs with photos and capture handwritten/text/voice/cart orders synced with Tally/ERP.',
      imageClass: 'card1-image',
      imageUrl: SHARED_PNGS.CaptureOrdersImage,
      btnText: 'View',
      status: jtbdDataFromFirebase?.[0]?.groups
        .flatMap((group) => group.items)
        ?.every((item) => item?.isCompleted)
        ? 'completed'
        : jtbdDataFromFirebase?.[0]?.groups
              .flatMap((group) => group.items)
              ?.every((item) => !item?.isCompleted)
          ? 'not-started'
          : 'in-progress',
      onBtnClick: orderManagementJtbdClick,
    },
    {
      heading: 'Automate Business Communication',
      description:
        'One click connect with Tally/ERP for AI to send invoices, dispatch notes, payment reminders and answer queries.',
      imageClass: 'card4-image',
      imageUrl: SHARED_PNGS.AutomateBusinessImage,
      btnText: 'View',
      status: 'not-started',
      pending: true,
      onBtnClick: () => {},
    },
    {
      heading: 'Integrate Field & Operations Teams ',
      description:
        'View and Manage all business chats on WhatsApp - distributors, sales teams, operations - in one virtual Dashboard.',
      imageClass: 'card2-image',
      imageUrl: SHARED_PNGS.IntegrateFieldImage,
      btnText: 'View',
      status: 'not-started',
      pending: true,
      onBtnClick: () => {},
    },
    {
      heading: 'Let AI Handle Customer Queries',
      description:
        'Answer product queries (specs/ availability/ price/ schemes) and get orders.',
      imageClass: 'card5-image',
      imageUrl: SHARED_PNGS.LetAIHandleImage,
      btnText: 'View',
      status: 'not-started',
      pending: true,
      onBtnClick: () => {},
    },
  ];

  useEffect(() => {
    fetchEventReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        events: jtbdEvents,
      },
    });
  }, []);

  return {
    JTBD_HIGHLIGHTS,
  };
};
