import {
  dispatch,
  getCurrentJTBDEvent,
  getCurrentTooltipId,
  getCurrentTooltipIndex,
  getCustomerThreads,
  getIsJTBDTourActive,
  getWorkspaceId,
  updateCurrentChannel,
  updateCurrentTooltipId,
  updateCurrentTooltipIndex,
  useAppSelector,
  useCreateTrailOrderMutation,
  useUpsertEventMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Step } from 'react-joyride';
import { JTBDTooltipData } from './data/jtbd-tooltip-data';
import { sortThreads } from '@zonofi/chats-common';

export const useJTBDTourController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const joyrideRef = useRef(null);
  const currentEvent = useAppSelector(getCurrentJTBDEvent);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);
  const customerThreads = sortThreads(useAppSelector(getCustomerThreads));
  const workspaceId = useAppSelector(getWorkspaceId);
  const [createTrailOrderReq, createTrailOrderRes] =
    useCreateTrailOrderMutation();
  const [upsertEventReq] = useUpsertEventMutation();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(false);

  const channelId = useMemo(
    () => customerThreads?.[0]?.id ?? '',
    [customerThreads]
  );

  const customerId = useMemo(() => {
    return customerThreads?.[0]?.customerId ?? '';
  }, [customerThreads]);

  const createTrailOrder = useCallback(() => {
    createTrailOrderReq({
      customerId: customerId,
      sellerWorkspaceId: workspaceId,
    });
    dispatch(updateCurrentChannel(channelId));
  }, [channelId, customerId]);

  const tooltipBtnClick = useCallback(() => {
    upsertEventReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        event: currentEvent,
      },
    });
  }, [currentEvent]);

  const steps = useMemo(() => {
    const stepsData = JTBDTooltipData(currentTooltipId) || [];

    return stepsData?.map((step: Step) => {
      if (step?.data?.secondaryButton) {
        return {
          ...step,
          data: {
            ...step?.data,
            onClick: () => {
              step?.data?.onClick();
              tooltipBtnClick();
            },
            secondaryBtnClick: createTrailOrder,
          },
        };
      } else {
        return {
          ...step,
          data: {
            ...step?.data,
            onClick: () => {
              step?.data?.onClick();
              tooltipBtnClick();
            },
          },
        };
      }
    });
  }, [currentTooltipId, createTrailOrder, tooltipBtnClick]);

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

  const waitForElement = useCallback(
    (selector: string, maxRetries = 100): Promise<Element | null> => {
      return new Promise((resolve) => {
        let retryCount = 0;
        const checkInterval = 100;

        const check = () => {
          const element = document.querySelector(selector);
          console.log('test: selector: ', selector);
          console.log('test: element: ', element);

          if (element) {
            resolve(element);
            return;
          }

          retryCount++;
          if (retryCount >= maxRetries) {
            resolve(null);
            return;
          }

          setTimeout(check, checkInterval);
        };

        check();
      });
    },
    []
  );

  useEffect(() => {
    if (!isJtbdTourActive || !currentTooltipId) {
      return;
    }

    const currentStep = steps?.[currentTooltipIndex];
    if (!currentStep?.target) {
      return;
    }

    const selector = currentStep.target as string;
    setHoldTourRun(true);

    waitForElement(selector).then((element) => {
      if (element) {
        setTimeout(() => {
          setHoldTourRun(false);
        }, 200);
      } else {
        setHoldTourRun(false);
      }
    });
  }, [
    currentTooltipId,
    currentTooltipIndex,
    isJtbdTourActive,
    steps,
    location.pathname,
    waitForElement,
  ]);

  useEffect(() => {
    if (currentTooltipId) {
      dispatch(updateCurrentTooltipIndex(0));
    }
  }, [currentTooltipId]);

  useEffect(() => {
    if (createTrailOrderRes?.isSuccess && createTrailOrderRes?.data) {
      dispatch(updateCurrentChannel(channelId));
      dispatch(updateCurrentTooltipIndex(1));
    }
  }, [channelId, createTrailOrderRes]);

  useEffect(() => {
    console.log('test: steps: ', steps);
  }, [steps]);

  return {
    checkDrawerReady,
    currentTooltipId,
    currentTooltipIndex,
    holdTourRun,
    isJtbdTourActive,
    joyrideRef,
    navigate,
    setHoldTourRun,
    steps,
  };
};
