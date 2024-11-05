import { ThemeContext, SHARED_SVGS } from '@zonofi/shared';
import React, { useContext } from 'react';
import './KpiList.scss';
import { UserKpis } from '@zonofi/seller-rtk-store';

interface KpiListProps {
  setKpis: (val: UserKpis[]) => void;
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
      {pinnedList.map((item) => (
        <div
          className="kpi-list-option-item"
          onClick={() => {
            const newKpiList = kpiList?.map((x) => ({
              kpi_id: x.kpi_id,
              pinned: x.kpi_id === item.kpi_id ? false : x.pinned,
            }));
            setKpis(newKpiList);
          }}
        >
          <img
            src={SHARED_SVGS.PinnedIcon}
            alt=""
            className="kpi-list-option-item-icon"
          />
          <span className="kpi-list-option-item-text" style={theme.fontConfig.regular}>
            {item.kpi_name}
          </span>
        </div>
      ))}
      <div className="kpi-list-option-hr-line" />
      <div className="kpi-list-option-header" style={theme.fontConfig.semiBold}>
        Others
      </div>
      {unPinnedList.map((item) => (
        <div
          className="kpi-list-option-item"
          onClick={() => {
            const newKpiList = kpiList?.map((x) => ({
              kpi_id: x.kpi_id,
              pinned: x.kpi_id === item.kpi_id ? true : x.pinned,
            }));
            setKpis(newKpiList);
          }}
        >
          <img
            src={SHARED_SVGS.UnPinnedIcon}
            alt=""
            className="kpi-list-option-item-icon"
          />
          <span className="kpi-list-option-item-text" style={theme.fontConfig.regular}>
            {item.kpi_name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default KpiList;
