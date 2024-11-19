import { ThemeContext, SHARED_SVGS, ToastType } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import './KpiList.scss';
import { UserKpis } from '@zonofi/seller-rtk-store';
import { Toast } from '@zonofi/seller-design-system';
import { truncate } from 'lodash';

interface KpiListProps {
  setKpis: (
    kpitList: {
      kpi_id: string;
      position: number;
    }[]
  ) => void;
  kpiList: UserKpis[];
}

export const KpiList: React.FC<KpiListProps> = ({ setKpis, kpiList }) => {
  const { theme } = useContext(ThemeContext);
  const pinnedList = kpiList?.filter((x) => x?.pinned);
  const [toast, setToast] = useState(false);

  const unPinnedList = kpiList?.filter((x) => !x?.pinned);

  React.useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(false);
      }, 5000);

      return () => clearTimeout(timer);
    }

    return undefined;
  }, [toast]);

  return (
    <div className="kpi-list-option">
      <div className="kpi-list-option-header" style={theme.fontConfig.semiBold}>
        Pinned (Max 8 Metrics)
      </div>
      {pinnedList?.map((item, index) => (
        <div
          className="kpi-list-option-item"
          onClick={() => {
            const newKpiList = pinnedList
              ?.filter((i) => i?.kpi_id !== item?.kpi_id)
              ?.map((x, indexVaue) => ({
                kpi_id: x.kpi_id,
                position: indexVaue + 1,
              }));
            setKpis(newKpiList);
          }}
        >
          <img
            src={SHARED_SVGS.PinnedIcon}
            alt=""
            className="kpi-list-option-item-icon"
          />
          <span
            className="kpi-list-option-item-text"
            style={theme.fontConfig.regular}
          >
            {item.kpi_name}
          </span>
        </div>
      ))}
      <div className="kpi-list-option-hr-line" />
      <div className="kpi-list-option-header" style={theme.fontConfig.semiBold}>
        Others
      </div>
      <div style={{ overflowY: 'scroll', maxHeight: '115px' }}>
        {unPinnedList?.map((item, index) => (
          <div
            className={
              pinnedList?.length >= 8
                ? 'kpi-list-option-otherItem'
                : 'kpi-list-option-item'
            }
            onClick={() => {
              if (pinnedList?.length >= 8) {
                setToast(true);
              } else {
                const currentKpiList = pinnedList?.map((x) => ({
                  kpi_id: x.kpi_id,
                  position: x.position,
                }));
                setKpis([
                  ...currentKpiList,
                  {
                    kpi_id: item?.kpi_id,
                    position: pinnedList?.length + 1,
                  },
                ]);
              }
            }}
          >
            <img
              src={SHARED_SVGS.UnPinnedIcon}
              alt=""
              className="kpi-list-option-item-icon"
            />
            <span
              className="kpi-list-option-item-text"
              style={theme.fontConfig.regular}
            >
              {item.kpi_name}
            </span>
          </div>
        ))}
      </div>
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={'Maximum Metrics Limit Reached'}
        description={
          'You can only pin up to 8 metrics at a time. Please remove a metric to add a new one.'
        }
        toastType={ToastType?.ERROR}
      />
    </div>
  );
};

export default KpiList;
