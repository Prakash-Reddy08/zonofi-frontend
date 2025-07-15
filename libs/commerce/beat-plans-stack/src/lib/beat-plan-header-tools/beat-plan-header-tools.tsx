import React, { Dispatch, SetStateAction, useState } from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import './beat-plan-header-tools.scss';
import { CreateBeatPlanDropdown } from '../create-beat-plan-dropdown/create-beat-plan-dropdown';
import { BeatPlanViewType } from '@zonofi/seller-rtk-store';

interface BeatPlanHeaderProps {
  beatPlanViewType?: BeatPlanViewType;
  setBeatPlanViewType?: Dispatch<SetStateAction<BeatPlanViewType>>;
  showViewType?: boolean;
  showCreateBeatPlans?: boolean;
}

export const BeatPlanHeaderTools: React.FC<BeatPlanHeaderProps> = ({
  beatPlanViewType,
  setBeatPlanViewType,
  showViewType = true,
  showCreateBeatPlans = true,
}) => {
  const [popup, setPopup] = useState(false);
  return (
    <div className="beat-plan-header-container">
      {/* <CustomSvg
          svg={SHARED_SVGS.SchedulerIcon}
          colors={{
            fill: '#000',
          }}
        />

        <div
          style={{
            height: 36,
            width: 1,
            ...globalStyles.mL12,
            ...globalStyles.mR12,
            backgroundColor: '#BFBFBF',
          }}
        /> */}
      {showCreateBeatPlans && (
        <CreateBeatPlanDropdown popup={popup} setPopup={setPopup} />
      )}

      {showViewType && (
        <>
          <div
            style={{
              height: 36,
              width: 1,
              ...globalStyles.mL12,
              ...globalStyles.mR12,
              backgroundColor: '#BFBFBF',
            }}
          />
          <div style={{ width: 72, height: 36, ...globalStyles.displayFlex }}>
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
              onClick={() =>
                setBeatPlanViewType &&
                setBeatPlanViewType(BeatPlanViewType.CALENDAR_VIEW)
              }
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
                borderRadius: '0px 6px 6px 0px',
                cursor: 'pointer',
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                border: '1px solid #D9D9D9',
                backgroundColor:
                  beatPlanViewType === BeatPlanViewType.LIST_VIEW
                    ? '#32A7E8'
                    : 'transparent',
              }}
              onClick={() =>
                setBeatPlanViewType &&
                setBeatPlanViewType(BeatPlanViewType.LIST_VIEW)
              }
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
        </>
      )}
    </div>
  );
};
