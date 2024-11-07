import React, { useContext, useEffect, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { campaignConfig } from '../config/campaign';
import { data } from '../dummyData';
import {
  GetStatus,
  GetString,
  KebabMenu,
  KebabMenuProps,
} from '@zonofi/ui-components';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import moment from 'moment';
import {
  getWorkspace,
  useAppSelector,
  useLazyGetAllCampaignsQuery,
} from '@zonofi/seller-rtk-store';

export const useCampaingScreen = () => {
  const { theme } = useContext(ThemeContext);
  const workspace = useAppSelector(getWorkspace);
  const [openDrawer, setOpenDrawer] = useState(false);
  // const [getCampaignList, campaignList] = useLazyGetAllCampaignsQuery()
  const columns = useReactTableCell(
    campaignConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const kebabMenuOptions: KebabMenuProps = {
    options: [
      {
        text: 'Edit',
        onClick: () => {},
        icon: SHARED_SVGS.EditPencilIcon,
      },
      {
        text: 'Publish ',
        onClick: () => {},
        icon: SHARED_SVGS.CheckIcon,
      },
      {
        text: 'Copy Embedded Code',
        onClick: () => {},
        icon: SHARED_SVGS.Copy,
      },
      {
        text: 'Clone',
        onClick: () => {},
        icon: SHARED_SVGS.CloneIcon,
      },
      {
        text: 'Delete',
        onClick: () => {},
        icon: SHARED_SVGS.DeleteIcon,
      },
    ],
  };

  const CreateCampaign = () => {
    return (
      <div
        className="campaign-screen-create"
        onClick={() => setOpenDrawer(true)}
      >
        <img
          alt="add-circle"
          src={SHARED_SVGS.AddCircle}
          width="12px"
          height="12px"
          style={{ marginTop: '2px' }}
        />
        <GetString
          text="Create Campaign"
          fontSize="14px"
          fontColor="#33A7E8"
          fontStyle="semibold"
        />
      </div>
    );
  };

  const getColor = (status: string) => {
    if (status === 'not published') {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const getColumnData = () => {
    return data.data.map((item) => ({
      image: <img alt="img" src={SHARED_SVGS.SampleProductIcon} />,
      name: (
        <div className="campaign-screen-product-desc">
          <GetString
            text={item.name}
            style={{ whiteSpace: 'nowrap' }}
            fontColor=" #32A7E8"
          />
          <CustomEllipsis
            content={item.description}
            maxLength={50}
            customTextStyle={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#1F1F1F',
            }}
          />
          <GetString
            text={`Created on ${moment(item.createdDate).format(
              'DD MMM YYYY'
            )}  | 24 Customers  |  10 Products`}
            fontSize="12px"
            fontColor="#8C8C8C"
            style={{ whiteSpace: 'nowrap' }}
          />
        </div>
      ),
      target: item.campaignMetrics.target,
      sent: item.campaignMetrics.sent,
      impressions: item.campaignMetrics.impressions,
      engaged: item.campaignMetrics.engaged,
      ordered: item.campaignMetrics.ordered,
      roi: item.campaignMetrics.roi,
      status: (
        <GetStatus
          text={item.campaignMetrics.status}
          bgColor={getColor(item.campaignMetrics.status).bgColor}
          fontColor={getColor(item.campaignMetrics.status).fontColor}
        />
      ),
      actions: (
        <div className="campaign-screen-resend-btn">
          <img
            alt=""
            src={
              item.campaignMetrics.status === 'not published'
                ? SHARED_SVGS.CheckIcon
                : SHARED_SVGS.ResendIcon
            }
          />
          <KebabMenu options={kebabMenuOptions.options} />{' '}
        </div>
      ),
    }));
  };

  // useEffect(()=>{
  //   getCampaignList({
  //     sellerWorkspaceId: workspace.id,
  //     workspaceId: workspace.id,
  //   })
  // },[])

  return {
    columns,
    openDrawer,
    setOpenDrawer,
    getColumnData,
    CreateCampaign,
    getColor,
  };
};
