import { Z_PNGS } from '@zonofi/seller-design-system';
import { useState } from 'react';

export const useERPDataSyncSetup = () => {
  const [selectedErp, setSelectedErp] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [fileUploaded, setFileUploaded] = useState<boolean>(false);

  const erps: {
    id: string;
    icon: string;
    disable: boolean;
  }[] = [
    {
      id: 'tally',
      icon: Z_PNGS.ERP1,
      disable: false,
    },
    {
      id: 'marg',
      icon: Z_PNGS.ERP2,
      disable: true,
    },
    {
      id: 'bizom',
      icon: Z_PNGS.ERP3,
      disable: true,
    },
    {
      id: 'sap',
      icon: Z_PNGS.ERP4,
      disable: true,
    },
    {
      id: 'busy',
      icon: Z_PNGS.ERP5,
      disable: true,
    },
    {
      id: 'Other',
      icon: Z_PNGS.ERP6,
      disable: false,
    },
  ];

  return {
    erps,
    selectedErp,
    setSelectedErp,
    selectedType,
    setSelectedType,
    fileUploaded,
    setFileUploaded,
  };
};
