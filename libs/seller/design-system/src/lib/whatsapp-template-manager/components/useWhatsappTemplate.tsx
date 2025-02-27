import React, { useCallback, useEffect, useState } from 'react';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { useReactTableCell } from '@zonofi/seller-utilities';
import { wabaTemplateConfig } from './wabaTemplateConfig';
import { GetStatus, KebabMenu } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

export const useWhatsappTemplate = () => {
  const [whatsappTemplateDrawer, setWhatsappTemplateDrawer] = useState(false);
  console.log(whatsappTemplateDrawer, 'return the whatsappAppTemplateStatus');
  const columns = useReactTableCell(
    wabaTemplateConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const toggleWhatsappTemplateDrawer = useCallback(() => {
    setWhatsappTemplateDrawer((prev) => !prev);
  }, []);

  const wabaTemplatesAction = (status: any) => {
    return [
      {
        text: 'Duplicate',
        icon: SHARED_SVGS?.CloneIcon,
        fontColor: '#262626',
        onClick: (id) => {},
      },
    ];
  };

  const getColor = (status: string) => {
    switch (status) {
      case 'Modified':
        return { bgColor: '#FFEBC2', fontColor: '#734D00' };
      case 'Rejected':
        return { bgColor: '#F7CFC5', fontColor: '#631805' };
      case 'Active':
        return { bgColor: '#CCEFE0', fontColor: '#135439' };
      case 'In Review':
        return { bgColor: '#F0F0F0', fontColor: '#1F1F1F' };
      default:
        return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
    }
  };
  const dummyData: any[] = [
    {
      id: '1',
      templateName: 'Welcome Message',
      language: 'English',
      status: 'Modified',
      whatsappPhoneNo: '+1234567890',
      lastEdited: '5days ago',
    },
    {
      id: '2',
      templateName: 'Order Confirmation',
      language: 'Spanish',
      status: 'Rejected',
      whatsappPhoneNo: '+1987654321',
      lastEdited: '5days ago',
    },
    {
      id: '3',
      templateName: 'Support Reply',
      language: 'French',
      status: 'Active',
      whatsappPhoneNo: '+1122334455',
      lastEdited: '5days ago',
    },
  ];
  useEffect(() => {
    const timer = setTimeout(() => {
      setWhatsappTemplateDrawer(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const getRowData = () => {
    return (
      dummyData?.map((item, key) => ({
        sNo: key + 1,
        templateName: (
          <div className="whatsapp-getRow">
            <div className="whatsapp-getRow-container">
              <span className="whatsapp-getRow-container-text">
                new_order_createds
              </span>
              <div className="whatsapp-getRow-container-recent">
                <span className="whatsapp-getRow-container-recent-text">
                  New
                </span>
              </div>
            </div>
            <span className="whatsapp-getRow-text">Utility</span>
          </div>
        ),
        Language: item?.language,
        status: (
          <GetStatus
            text={item?.status}
            bgColor={getColor(item?.status).bgColor}
            fontColor={getColor(item?.status).fontColor}
          />
        ),
        lastEdited: item?.lastEdited,
        action: (
          <div className="whatsapp-manager-kebab-menu">
            <KebabMenu
              options={wabaTemplatesAction(item?.status)}
              CamId={item?.id}
            />
          </div>
        ),
      })) ?? []
    );
  };
  return {
    getRowData,
    columns,
    setWhatsappTemplateDrawer,
    whatsappTemplateDrawer,
  };
};
