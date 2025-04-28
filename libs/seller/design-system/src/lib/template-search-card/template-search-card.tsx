/* eslint-disable-next-line */
import React, { useEffect } from 'react';
import { SearchCard } from '../search-card/search-card';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { GetStatus } from '@zonofi/zo-components';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export interface TemplateSearchCardProps {
  templateName: string;
  templateCategory: string;
  setInitialJson: (initialJson: any) => void;
  templateStatus: string;
  templateDetails: any;
  enableDivider: boolean;
  bgColor: string;
  fontColor: string;
  item: any;
  selectedTab: number;
  navigateToWhatsapp: (
    templateDetails: any,
    selectedTab: boolean,
    updatedDate: any,
    item: any
  ) => void;
  updatedDate: any;
  pageNo?: string;
  pageSize?: string;
  id?: string;
}

export const TemplateSearchCard: React.FC<TemplateSearchCardProps> = ({
  templateName,
  templateCategory,
  templateStatus,
  enableDivider,
  bgColor,
  fontColor,
  setInitialJson,
  templateDetails,
  selectedTab,
  navigateToWhatsapp,
  updatedDate,
  item,
  pageNo,
  pageSize,
  id,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedTabBool = selectedTab ? true : false;

  useEffect(() => {
    setInitialJson(templateDetails);
  }, [templateDetails]);

  const navigate = useNavigate();

  return (
    <SearchCard
      left={
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: '16px',
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontWeight: '600',
              lineHeight: '22px',
              justifyContent: 'center',
            }}
          >
            {templateName}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: '12px',
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                lineHeight: '16px',
                justifyContent: 'center',
              }}
            >
              {templateCategory}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <GetStatus
                text={templateStatus}
                bgColor={bgColor}
                fontColor={fontColor}
              />
            </div>
          </div>
        </div>
      }
      right={
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Button
            variant="contained"
            className="view-template-details"
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            onClick={() => {
              navigate(
                `template-manager?templateId=${item?.id}&wabaId=${
                  id || ''
                }&pageNo=${pageNo}&pageSize=${pageSize}&screen=${
                  selectedTab === 1 ? 'edit' : 'view'
                }&platformFlag=${selectedTab === 1 ? '1' : '0'}`
              );
            }}
          >
            View Details
          </Button>
        </div>
      }
      enableDivider={enableDivider}
    />
  );
};

export default TemplateSearchCard;
