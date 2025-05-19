import { Modal } from '@zonofi/shared';
import Joyride from 'react-joyride';
import React, { useMemo } from 'react';
import {
  dispatch,
  updateActiveTourTooltipIndex,
  getIsTourActive,
  useAppSelector,
  getActiveTourTooltipIndex,
  getActiveTourModuleIndex,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
} from '@zonofi/seller-rtk-store';
import { TourToolip } from './components/tour-tooltip';
import { TourCompletionModal } from './components/tour-completion-modal';
import './tour-controller.scss';
import { useTourController } from './useTourController';
import { TourTooltipData } from './data/tour-tooltip-data';

export const TourController: React.FC = () => {
  const isTourRunning = useAppSelector(getIsTourActive);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);

  const {
    holdTourRun,
    joyrideRef,
    openModal,
    setOpenModal,
    openModalWithChecklistCompletionStatus,
    waitForDrawer,
  } = useTourController();

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const steps = useMemo(() => {
    console.log(
      'steps data : ',
      activeTourTooltipIndex,
      activeTourModuleIndex,
      TourTooltipData(
        waitForDrawer,
        activeTourTooltipIndex,
        activeChecklistItemIndex,
        tourDataFromFirebase
      )[activeTourModuleIndex]
    );
    return TourTooltipData(
      waitForDrawer,
      activeTourTooltipIndex,
      activeChecklistItemIndex,
      tourDataFromFirebase
    )[activeTourModuleIndex];
  }, [waitForDrawer, activeTourTooltipIndex, activeTourModuleIndex]);

  console.log('run: ', isTourRunning && !holdTourRun);

  console.log('step: ', steps);

  return (
    <>
      <Joyride
        ref={joyrideRef}
        key={steps.length || activeTourModuleIndex || activeTourTooltipIndex}
        run={isTourRunning && !holdTourRun}
        stepIndex={activeTourTooltipIndex}
        tooltipComponent={TourToolip}
        continuous
        disableScrolling
        debug
        spotlightClicks={false}
        disableOverlayClose={true}
        steps={steps}
        callback={(data) => {
          console.log('react-joyride : ', data);
          const { action, index, type, status, step } = data;

          if (status === 'running') {
            // This handles when we manually update the step index
            if (index !== activeTourTooltipIndex) {
              return;
            }
          }

          if (type === 'step:after') {
            if (action === 'next') {
              dispatch(updateActiveTourTooltipIndex(index + 1));
            } else if (action === 'prev' && index > 0) {
              dispatch(updateActiveTourTooltipIndex(index - 1));
            }
          } else if (type === 'tour:end') {
            if (status === 'finished') {
              dispatch(updateActiveTourTooltipIndex(0)); // Reset
            }
            // Don't do anything for 'skipped' status since we handle skips manually
          }
        }}
        floaterProps={{
          disableAnimation: true,
          disableFlip: true,
        }}
        styles={{
          options: {
            zIndex: 100000,
          },
          spotlightLegacy: {
            backgroundColor: 'transparent',
            borderRadius: 4,
          },
          spotlight: {
            borderRadius: 4,
          },
          tooltipContainer: {
            position: 'absolute',
          },
        }}
      />
      <Modal
        open={openModal}
        onClickClose={() => setOpenModal(false)}
        modalContent={
          <TourCompletionModal
            openModalWithChecklistCompletionStatus={
              openModalWithChecklistCompletionStatus
            }
          />
        }
        customModalCloseButtonStyle={{ display: 'none' }}
        customModalStyle={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
          borderRadius: 16,
        }}
      />
    </>
  );
};
