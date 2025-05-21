import React, { useEffect, useState } from 'react';
import './home-screen-new.scss';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { LinearProgress } from '@mui/material';
import {
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getToken,
  getTourDataFromFirbase,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import WabaSetupDrawer from '../waba-setup-drawer/wabaSetupDrawer';
import { getConfigValue } from '@zonofi/common';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { ChecklistCards } from './checklist-cards';
import {
  resetTourProgress,
  updateTourProgress,
} from '@zonofi/seller-tour-stack';

export interface HomeScreenNewProps {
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
  newSellerName,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const accessToken = useAppSelector(getToken);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);

  const [wabaSetupStarted, setWabaSetupStarted] = useState(false);
  const [wabaSetupDone, setWabaSetupDone] = useState(false);
  const [wabaSetupFailed, setWabaSetupFailed] = useState(false);

  const [isWabaSetupDrawerOpen, setIsWabaSetupDrawerOpen] = useState(false);

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const onResetTour = () => {
    resetTourProgress(tourDataFromFirebase?.map((i) => i?.id));
  };

  // Add this function to calculate completion percentage
  const calculateCompletionPercentage = () => {
    if (tourDataFromFirebase && tourDataFromFirebase?.length === 0) {
      return 0;
    }

    const totalSteps = tourDataFromFirebase.length; // Total number of main checklist items
    const completedSteps = tourDataFromFirebase.filter(
      (value) => value.status === 'completed'
    ).length;
    let res = Math.floor((completedSteps / totalSteps) * 100);
    if (typeof res === 'number') {
      return res;
    }
    return 0;
  };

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
    if (
      activeTourTooltipIndex === 0 &&
      activeTourModuleIndex === 2 &&
      isTourActive
    ) {
      setIsWabaSetupDrawerOpen(true);
    }
  }, [activeTourModuleIndex, activeTourTooltipIndex, isTourActive]);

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
              <button onClick={onResetTour}>Reset Tour</button>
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

          <ChecklistCards />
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
