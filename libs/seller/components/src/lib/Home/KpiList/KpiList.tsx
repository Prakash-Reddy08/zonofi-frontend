import {
    ReportsKpiDefaultOptionsArray,
    KpiFilter,
    ThemeContext,
  } from '@zonofi/shared';
  import React, { useContext } from 'react';
  import './KpiList.scss';
  
  interface SelectedKpi {
    label: KpiFilter;
    KpiTime: {
      startKpi: Kpi;
      endKpi: Kpi;
    };
  }
  interface KpiListProps {
    selectedKpi: SelectedKpi;
    setSelectedKpi: (val: SelectedKpi) => any;
    setOpenKpiList: React.Dispatch<React.SetStateAction<boolean>>;
  }
  
  export const KpiList: React.FC<KpiListProps> = ({
    selectedKpi,
    setSelectedKpi,
    setOpenKpiList,
  }) => {
    const { theme } = useContext(ThemeContext);
    const KpiObj = ReportsKpiDefaultOptionsArray;
    return (
      <div className="Kpi-list-option">
        {KpiObj.map((item) => (
          <div
            className="option-item"
            style={{
              backgroundColor:
                selectedKpi?.label === item?.label ? '#E8F4FA' : '#fff',
            }}
            onClick={() => {
              setSelectedKpi(item);
              setOpenKpiList(false);
            }}
          >
            <span className="option-item-text" style={theme.fontConfig.regular}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    );
  };
  
  export default KpiList;
  