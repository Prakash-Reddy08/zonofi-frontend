import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import './home-screen-new.scss';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { Socket } from 'socket.io-client';
import usertour from 'usertour.js';
import { LinearProgress } from '@mui/material';
import {
  dispatch,
  Expanded,
  getActiveChecklistItemIndex,
  getChecklistSidebarCompletionStatus,
  getToken,
  getWorkspaceId,
  updateActiveChecklistTaskItem,
  updateExpandPanelFromHomeScreen,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import WabaSetupDrawer from '../waba-setup-drawer/wabaSetupDrawer';
import { getConfigValue } from '@zonofi/common';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { getTourProgress } from '@zonofi/seller-tour-stack';

export interface HomeScreenNewProps {
  userId: string;
  newSellerName: string;
}

export interface ERPEventResponse {
  sellerWorkspaceId: string;
  data: Data;
  eventType: string;
  entityName: string;
}

export interface Data {
  fileName: string;
  workspaceId: string;
  erpSyncBatchId: string;
  message: string;
  requestId: string;
}

export const HomeScreenNew: React.FC<HomeScreenNewProps> = ({
  userId,
  newSellerName,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const accessToken = useAppSelector(getToken);
  const activeChecklistIndex = useAppSelector(getActiveChecklistItemIndex);
  const [wabaSetupStarted, setWabaSetupStarted] = useState(false);
  const [wabaSetupDone, setWabaSetupDone] = useState(false);
  const [wabaSetupFailed, setWabaSetupFailed] = useState(false);

  const [activeChecklistItem, setActiveChecklistItem] = useState<number | null>(
    0
  );
  const [isWabaSetupDrawerOpen, setIsWabaSetupDrawerOpen] = useState(false);

  const navigate = useNavigate();

  const updatedChecklistItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  )[userId];

  const [completionStatus, setCompletionStatus] = useState<any>({});

  const getActiveContainerIndex = (checklistItemIndex: number) => {
    let temp = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8],
      [9, 10, 11],
    ];
    return temp.findIndex((i) => i?.includes(checklistItemIndex));
  };

  const toKebabCase = (str) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  const RedirectChecklistRoutes = {
    'Build Customer List': {
      route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
      action: false,
    },
    'Create Your Digital Catalog': {
      route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
      action: false,
    },
    'Set Up WABA': {
      route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
      action: false,
    },
    'Launch Your Campaign': {
      route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
      action: true,
    },
  };

  const mainChecklistItems = [
    {
      name: 'Build Customer List',
      description:
        'Upload your customer list to send bulk WhatsApp campaigns from your ZöTok account. Perfect for reaching new and existing customers with ease.',
      buttonName: 'Build Customers',
      imageKey: 'BuildCustomer',
      panel: 'panel1',
    },
    {
      name: 'Create Your Digital Catalog',
      description:
        'Add products with images to build a WhatsApp catalog. Features add-to-cart and checkout for seamless ordering. Share directly with customers to simplify sales.',
      buttonName: 'Build Catalogue',
      imageKey: 'ManageCatalogue',
      panel: 'panel2',
    },
    {
      name: 'Set Up WABA',
      description:
        'Connect your Meta WhatsApp Business Account to ZöTok. Send bulk messages and take orders effortlessly. No account? We’ll create one!',
      buttonName: 'SetupWABA',
      imageKey: 'SetupWABA',
      panel: 'panel3',
    },
    {
      name: 'Launch Your Campaign',
      description:
        'Select a product, customer list, and campaign template, then hit send. Publish across WhatsApp, Facebook, and Instagram from one platform.',
      buttonName: 'Publish',
      imageKey: 'PublishCampaign',
      panel: 'panel4',
    },
  ];

  // Add this function to calculate completion percentage
  const calculateCompletionPercentage = () => {
    if (!completionStatus) return 0;

    const totalSteps = 4; // Total number of main checklist items
    const completedSteps = Object.values(completionStatus).filter(
      (value) => value === true
    ).length;

    return (completedSteps / totalSteps) * 100;
  };

  useEffect(() => {
    if (!updatedChecklistItems || updatedChecklistItems.length === 0) return;

    setCompletionStatus((prev) => {
      let newStatus = { ...prev };

      // Check Build Customer List (first 3 items)
      const buildCustomerCompleted = updatedChecklistItems
        .slice(0, 3)
        .every((item) => item?.isCompleted === true);
      newStatus['Build Customer List'] = buildCustomerCompleted;

      // Check Manage Catalog (next 3 items)
      const manageCatalogCompleted = updatedChecklistItems
        .slice(3, 6)
        .every((item) => item?.isCompleted === true);
      newStatus['Create Your Digital Catalog'] = manageCatalogCompleted;

      // Check Set Up WABA (next 2 items)
      const setupWABACompleted = updatedChecklistItems
        .slice(6, 8)
        .every((item) => item?.isCompleted === true);
      newStatus['Set Up WABA'] = setupWABACompleted;

      // Check Publish Campaign (next 3 items)
      const publishCampaignCompleted = updatedChecklistItems
        .slice(8, 11)
        .every((item) => item?.isCompleted === true);
      newStatus['Launch Your Campaign'] = publishCampaignCompleted;

      return newStatus;
    });
  }, [updatedChecklistItems]);

  useEffect(() => {
    if (!completionStatus) return;

    const checklistOrder = [
      'Build Customer List',
      'Create Your Digital Catalog',
      'Set Up WABA',
      'Launch Your Campaign',
    ];

    const firstIncompleteIndex = checklistOrder.findIndex(
      (item) => !completionStatus[item]
    );

    if (firstIncompleteIndex === -1) {
      // All steps completed
      setActiveChecklistItem(null);
    } else {
      setActiveChecklistItem(firstIncompleteIndex);
    }
  }, [completionStatus]);

  useEffect(() => {
    console.log('useEffect running eventListener');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?sellerWorkspaceId=' +
            workspaceId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('connection established eventListener');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: eventListener ', event);
              console.log('event.data: eventListener ', event?.data);
              if (!event?.data?.length) {
                return;
              }
              const eventResponse: ERPEventResponse = JSON.parse(event?.data);
              // const eventResponse: ERPEventResponse = JSON.parse(event?.data);

              console.log('eventResponse: ', eventResponse);
              if (eventResponse?.eventType === 'START') {
                setWabaSetupStarted(true);
              }
              if (eventResponse?.eventType === 'FINISH') {
                setWabaSetupDone(true);
              }
              if (
                eventResponse?.eventType === 'FAILED' ||
                eventResponse?.eventType === 'ERROR' ||
                eventResponse?.eventType === 'CANCEL'
              ) {
                setWabaSetupFailed(true);
              }
              // onRefreshList();
            },
            onclose() {
              console.log('Connection closed by the server eventListener');
              console.log('aborting connection eventListener');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered eventListener');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: eventListener ', error);
        console.log('aborting connection eventListener');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        // fetchData();
      }
    };

    fetchData();

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, []);

  useEffect(() => {
    getTourProgress();
  }, []);

  console.log('activeChecklistIndex: ', activeChecklistIndex);

  return (
    <div className="home-screen-new primary-font-regular">
      <div className="home-screen-new-header">
        <span className="home-screen-new-header-heading primary-font-semibold">
          {`Hello, ${newSellerName}.`}
        </span>
        <span className="home-screen-new-header-subheading">
          Welcome to Zotok
        </span>
      </div>

      <div className="home-screen-new-container">
        <div className="home-screen-new-container-bar"></div>
        <div className="home-screen-new-container-body">
          <div className="home-screen-new-container-body-header">
            <span className="home-screen-new-container-body-header-text">
              Explore ZöTok
            </span>
            <span className="home-screen-new-container-body-header-heading">
              Grow revenue by WhatsApp campaigns!{' '}
              <span role="img" aria-label="rocket">
                🚀
              </span>
            </span>
            <span className="home-screen-new-container-body-header-subheading">
              Follow the steps in sequence, clicking Create to complete each
              action, and track your progress with the indicator.
            </span>
          </div>

          <div className="home-screen-new-container-body-progress-bar">
            <LinearProgress
              variant="determinate"
              value={calculateCompletionPercentage()}
              sx={{
                width: '100%',
                height: '10px',
                zIndex: 5,
                borderRadius: '50px',
                backgroundColor: '#CCEFE0',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#2ABB7F',
                  borderRadius: '50px',
                },
              }}
            />
            <div
              style={{
                display: 'flex',
                gap: '2px',
                zIndex: 6,
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CheckComp}
                width={16}
                height={16}
                colors={{ fill: '#2ABB7F' }}
              />
              <span
                className="primary-font-semibold"
                style={{
                  fontSize: '14px',
                  lineHeight: '20px',
                  color: 'black',
                }}
              >
                {calculateCompletionPercentage()}% complete
              </span>
            </div>
          </div>

          <div className="home-screen-new-container-body-steps">
            {mainChecklistItems?.map((item, idx) => {
              console.log('testing checklist-items from map : ', item);

              return (
                <div
                  key={idx}
                  className={`${
                    getActiveContainerIndex(activeChecklistIndex) === idx
                      ? 'border-container-selected'
                      : 'border-container'
                  }`}
                >
                  <div
                    className={`home-screen-new-container-body-steps-item`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveChecklistItem(idx);
                    }}
                  >
                    <div className="home-screen-new-container-body-steps-item-body">
                      <span className="home-screen-new-container-body-steps-item-body-label">
                        Step {idx + 1}
                      </span>

                      <div className="home-screen-new-container-body-steps-item-body-container">
                        <img
                          src={SHARED_PNGS[item?.imageKey]}
                          alt=""
                          className="home-screen-new-container-body-steps-item-body-container-image"
                        />
                        <div className="home-screen-new-container-body-steps-item-body-container-text">
                          <span className="home-screen-new-container-body-steps-item-body-container-text-heading primary-font-semibold">
                            {item?.name}
                          </span>
                          <span className="home-screen-new-container-body-steps-item-body-container-text-subheading">
                            {item?.description}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ZoButton
                      label={
                        completionStatus[item?.name]
                          ? 'Completed'
                          : item?.buttonName
                      }
                      // disabled={
                      //   !(
                      //     getActiveContainerIndex(activeChecklistIndex) === idx
                      //   ) || completionStatus[item?.name]
                      // }
                      onClick={async (e) => {
                        e.stopPropagation();
                        dispatch(updateIsTourActive(true));
                        dispatch(
                          updateExpandPanelFromHomeScreen(
                            item?.panel as Expanded
                          )
                        );
                        dispatch(updateActiveChecklistTaskItem(''));

                        if (item?.name === 'Set Up WABA') {
                          console.log('setting waba setup drawer open 87555');
                          setIsWabaSetupDrawerOpen(true);
                        } else if (
                          _.startCase(item.name) in RedirectChecklistRoutes
                        ) {
                          console.log('navigating to : 87555', item?.name);
                          navigate(
                            RedirectChecklistRoutes[_.startCase(item.name)]
                              .route
                          );
                        }
                      }}
                      startIcon={
                        completionStatus[item.name] && (
                          <SHARED_SVGS.ChecklistCompletedComp
                            width={20}
                            height={20}
                          />
                        )
                      }
                      className={`home-screen-new-container-body-steps-item-button primary-font-semibold ${toKebabCase(
                        item?.name
                      )} ${
                        getActiveContainerIndex(activeChecklistIndex) === idx
                          ? 'button-selected'
                          : ''
                      } ${
                        completionStatus[item?.name] ? 'button-completed' : ''
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <WabaSetupDrawer
        isOpen={isWabaSetupDrawerOpen}
        onClose={() => {
          setIsWabaSetupDrawerOpen(false);
        }}
        setWabaSetupStarted={setWabaSetupStarted}
        wabaSetupStarted={wabaSetupStarted}
        wabaSetupDone={wabaSetupDone}
        wabaSetupFailed={wabaSetupFailed}
        setWabaSetupFailed={setWabaSetupFailed}
        setWabaSetupDone={setWabaSetupDone}
      />
    </div>
  );
};
