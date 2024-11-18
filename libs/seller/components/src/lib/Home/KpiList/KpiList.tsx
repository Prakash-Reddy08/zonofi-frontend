import { ThemeContext, SHARED_SVGS } from '@zonofi/shared';
import React, { useContext } from 'react';
import './KpiList.scss';
import { UserKpis } from '@zonofi/seller-rtk-store';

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

  const unPinnedList = kpiList?.filter((x) => !x?.pinned);
  return (
    <div className="kpi-list-option">
      <div className="kpi-list-option-header" style={theme.fontConfig.semiBold}>
        Pinned (Max 8 Metrics)
      </div>
      {pinnedList.map((item, index) => (
        <div
          className="kpi-list-option-item"
          onClick={() => {
            const newKpiList = pinnedList
              ?.filter((i) => i?.kpi_id !== item?.kpi_id)
              ?.map((x) => ({
                kpi_id: x.kpi_id,
                position: x.position,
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
        {unPinnedList.map((item, index) => (
          <div
            className={
              pinnedList?.length >= 8
                ? 'kpi-list-option-otherItem'
                : 'kpi-list-option-item'
            }
            onClick={
              pinnedList?.length >= 8
                ? undefined
                : () => {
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
            }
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
    </div>
  );
};

export default KpiList;
