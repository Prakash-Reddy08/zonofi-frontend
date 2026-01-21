import { Tab } from '@mui/material';
import { theme } from '@zonofi/common';
import React, { useMemo, useState } from 'react';

import './dummy-smart-filter.scss';
interface hookFilterProps {
  stringInputItemOptions: any;
  booleanInputItemOptions: any;
  arithmeticInputItemOptions: any;
  listInputItemOptions: any;
  treeInputItemOptions: any;
  listInputItemOptionsWithSearch: any;
  showInvoiceDateFilter?: boolean;
}

export const useDummySmartFilter = ({
  stringInputItemOptions,
  booleanInputItemOptions,
  arithmeticInputItemOptions,
  listInputItemOptions,
  treeInputItemOptions,
  listInputItemOptionsWithSearch,
  showInvoiceDateFilter = false,
}: hookFilterProps) => {
  const handleTabChange = (event, newValue) => {
    setSelectedFilterTab(newValue);
  };
  const tabs = useMemo(() => {
    const allOptions = [
      ...(booleanInputItemOptions ?? []),
      ...(arithmeticInputItemOptions ?? []),
      ...(treeInputItemOptions ?? []),
      ...(listInputItemOptions ?? []),
      ...(listInputItemOptionsWithSearch ?? []),
    ];

    // Add Invoice Date tab if enabled
    if (showInvoiceDateFilter) {
      allOptions.push('Invoice Date');
    }

    const baseTabs = stringInputItemOptions
      ? [
          <Tab
            key="others"
            label="Others"
            value="Others"
            className="filter-tab comms-font-size-regular"
            style={{
              alignItems: 'start',
              color: '#454545',
              padding: '8px 16px',
              minHeight: '36px',
            }}
            sx={{
              fontFamily: 'Segoe-UI-VF',
              '&.Mui-selected': {
                color: '#32A7E8 !important',
                fontFamily: 'Segoe-UI-SemiBold',
                fontWeight: '600',
                alignItems: 'start',
                backgroundColor: '#EBF6FD',
              },
            }}
          />,
        ]
      : [];

    if (allOptions.length > 0) {
      const dynamicTabs = allOptions
        .filter((option) => option)
        .map((option, index) => (
          <Tab
            key={`dynamic-tab-${index}`}
            value={option}
            label={option}
            className="filter-tab comms-font-size-regular"
            style={{
              alignItems: 'start',
              color: '#454545',
              padding: '8px 16px',
              minHeight: '36px',
            }}
            sx={{
              fontFamily: 'Segoe-UI-VF',
              '&.Mui-selected': {
                color: '#32A7E8 !important',
                fontFamily: 'Segoe-UI-SemiBold',
                fontWeight: '600',
                alignItems: 'start',
                backgroundColor: '#EBF6FD',
              },
            }}
          />
        ));

      return [...baseTabs, ...dynamicTabs];
    }
    return baseTabs;
  }, [
    stringInputItemOptions,
    booleanInputItemOptions,
    arithmeticInputItemOptions,
    listInputItemOptions,
    listInputItemOptionsWithSearch,
    showInvoiceDateFilter,
  ]);
  const [selectedFilterTab, setSelectedFilterTab] = useState(
    tabs?.[0]?.props?.value
  );

  return {
    tabs,
    selectedFilterTab,
    handleTabChange,
  };
};
