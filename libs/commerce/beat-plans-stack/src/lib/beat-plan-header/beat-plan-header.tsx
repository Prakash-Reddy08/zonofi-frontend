import React, { Dispatch, SetStateAction, useState } from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import './beat-plan-header.scss';
import { ArrowBackIos } from '@mui/icons-material';
import { GetString } from '@zonofi/zo-components';
import { CreateBeatPlanDropdown } from '../create-beat-plan-dropdown/create-beat-plan-dropdown';
import { BeatPlanViewType } from '@zonofi/seller-rtk-store';

interface BeatPlanHeaderProps {
  onGoBack: () => void;
  beatPlanViewType: BeatPlanViewType;
  setBeatPlanViewType: Dispatch<SetStateAction<BeatPlanViewType>>;
}

export const BeatPlanHeader: React.FC<BeatPlanHeaderProps> = ({
  onGoBack,
  beatPlanViewType,
  setBeatPlanViewType,
}) => {
  const [popup, setPopup] = useState(false);
  return (
    <div className="beat-plan-header-container">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <div onClick={onGoBack} style={{ cursor: 'pointer' }}>
          <ArrowBackIos fontSize="small" />
        </div>
        <GetString
          text={'Beat Plans'}
          fontSize="16px"
          fontStyle="semibold"
          style={{ ...globalStyles.mL8, ...globalStyles.mB4 }}
        />
      </div>
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {/* <CustomSvg
          svg={SHARED_SVGS.SchedulerIcon}
          colors={{
            fill: '#000',
          }}
        /> */}

        <div
          style={{
            height: 36,
            width: 1,
            ...globalStyles.mL12,
            ...globalStyles.mR12,
            backgroundColor: '#BFBFBF',
          }}
        />
        <CreateBeatPlanDropdown popup={popup} setPopup={setPopup} />
        <div
          style={{
            height: 36,
            width: 1,
            ...globalStyles.mL12,
            ...globalStyles.mR12,
            backgroundColor: '#BFBFBF',
          }}
        />
        <div style={{ width: 144, height: 36, ...globalStyles.displayFlex }}>
          <div
            style={{
              width: '50%',
              height: '100%',
              borderRadius: '6px 0px 0px 6px',
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              border: '1px solid #D9D9D9',
              backgroundColor:
                beatPlanViewType === BeatPlanViewType.CALENDAR_VIEW
                  ? '#32A7E8'
                  : 'transparent',
            }}
            onClick={() => setBeatPlanViewType(BeatPlanViewType.CALENDAR_VIEW)}
          >
            <CustomSvg
              svg={SHARED_SVGS.CalendarIconComponent}
              colors={{
                fill:
                  beatPlanViewType === BeatPlanViewType.CALENDAR_VIEW
                    ? '#fff'
                    : '#000',
              }}
            />
          </div>
          <div
            style={{
              width: '50%',
              height: '100%',
              borderRadius: '[0px 6px 6px 0px',
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              border: '1px solid #D9D9D9',
              backgroundColor:
                beatPlanViewType === BeatPlanViewType.LIST_VIEW
                  ? '#32A7E8'
                  : 'transparent',
            }}
            onClick={() => setBeatPlanViewType(BeatPlanViewType.LIST_VIEW)}
          >
            <CustomSvg
              svg={SHARED_SVGS.ListViewComp}
              colors={{
                fill:
                  beatPlanViewType === BeatPlanViewType.LIST_VIEW
                    ? '#fff'
                    : '#000',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
