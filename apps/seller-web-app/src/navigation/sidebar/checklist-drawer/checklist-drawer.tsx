import React, { useEffect, useState } from 'react';
import './checklist-drawer-sidebar.scss';
import {
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  RouteCategoryMap,
  SHARED_SVGS,
  SpotlightCard,
} from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  dispatch,
  Expanded,
  getActiveChecklistTaskItem,
  getChecklistSidebarCompletionStatus,
  getExpandPanelFromHomeScreen,
  getUserId,
  updateActiveChecklistTaskItem,
  updateShowChecklistSidebar,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  SidebarCampaignChecklist,
  SidebarCustomerChecklist,
  SidebarProductChecklist,
  SidebarTourHeader,
  SidebarWABAChecklist,
} from '@zonofi/seller-tour-stack';
import { useChecklistDrawer } from '../helpers/use-checklist-drawer';
// import { styled } from '@mui/material/styles';

interface ChecklistSidebarProps {
  checklistItem?: any;
  cachedChecklistItems?: any[];
  stepStates?: any[];
  getCompletionPercentage: () => number;
  CHECKLIST_NAV_MAP: Record<
    string,
    { route: string; params: string; openDrawer: 'add' | 'edit' | null }
  >;
}

const OpenPanelRouteMap: Record<string, Expanded> = {
  [CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST]: 'panel1',
  [CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST]: 'panel2',
  [ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path]: 'panel3',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST]: 'panel4',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS]: 'panel4',
};
export const ChecklistDrawer: React.FC = () => {
  const {
    cachedChecklistItemsSidebar: cachedChecklistItems,
    getCompletionPercentage,
    CHECKLIST_NAV_MAP,
  } = useChecklistDrawer();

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

  const userID = useAppSelector(getUserId);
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
    cachedChecklistItems?.forEach(
      (item) =>
        (homeScreenSidebarCompletionStatus = {
          ...homeScreenSidebarCompletionStatus,
          [item?.title]: item?.isCompleted,
        })
    );
  }, [cachedChecklistItems]);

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
  }, [cachedChecklistItems]);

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

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '246px',
        height: '100vh',
        position: 'relative',
        zIndex: 0,
        background: '#E6F0FF',
        border: '1px solid #D9D9D9',
        borderTop: 'none',
        borderLeft: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          top: 0,
          position: 'absolute',
          height: '8px',
          zIndex: 5,
          background:
            'linear-gradient(90deg, #8C3CFF -0.88%, #32A7E8 24.28%, #2ABB7F 49.35%, #0067FF 74.08%, #262626 99.16%)',
        }}
      />
      {/* Header */}
      <SidebarTourHeader completed={completed} handleClose={handleClose} />

      {/* Steps Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          overflow: 'auto',
          padding: '12px',
          paddingTop: '16px',
          boxSizing: 'border-box',
          width: '100%',
          background:
            'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
        }}
      >
        <div
          className="primary-font-semibold"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            width: '100%',
          }}
        >
          {/* Step 1 */}
          <SidebarCustomerChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={updatedCachedChecklistItems}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />
          {/* </div> */}

          {/* Step 2 */}
          <SidebarProductChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={updatedCachedChecklistItems}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />

          {/* Step 3 */}
          <SidebarWABAChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={updatedCachedChecklistItems}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />

          {/* Step 4 */}
          <SidebarCampaignChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={updatedCachedChecklistItems}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />
        </div>
        {/* Footer */}
        <ZoButton
          className="primary-font-semibold go-to-home-button"
          onClick={() => {
            navigate(ALL_ROUTES.HOME_PAGE.path);
          }}
          isLoading={false}
          disabled={false}
          startIcon={<SHARED_SVGS.HomeComp width={20} height={20} />}
          label={'Go to Home'}
          size="small"
        />
        {/* <GradientButton
          variant="contained"
          disableElevation
          className="primary-font-semibold"
          startIcon={<Z_SVGS.Home width={20} height={20} />}
          sx={{ position: 'relative', zIndex: 3 }}
        >
          Go to Home sx
        </GradientButton> */}
      </div>
    </div>
  );
};

// const GradientButton = styled(Button)(({ theme }) => ({
//   display: 'flex',
//   gap: '8px',
//   color: '#ffffff !important', // Force white text
//   borderRadius: '4px',
//   fontSize: '14px',
//   lineHeight: '20px',
//   padding: '12px 16px',
//   position: 'relative',
//   overflow: 'hidden',
//   textTransform: 'none',
//   background: '#32a7e8', // Fallback color
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     background: 'linear-gradient(93.07deg, #32a7e8 6.97%, #8c3cff 113.11%)',
//     opacity: 1,
//     transition: 'opacity 0.5s ease-in-out',
//     zIndex: 0, // Behind content
//   },
//   '&:hover::before': {
//     opacity: 0,
//   },
//   // Target content wrapper
//   '& .MuiButton-startIcon': {
//     position: 'relative',
//     zIndex: 1,
//   },
// }));
