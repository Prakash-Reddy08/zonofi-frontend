import React from 'react';
import { ALL_ROUTES, CustomSvg, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  GetConnectedUsersApiResponse,
  ConnectedUsersStatusEnum,
  getWorkspaceId,
  DeleteWabaAccountRequest,
} from '@zonofi/seller-rtk-store';
import { Z_SVGS } from '../../assets';
import { Spinner } from '../../loading-spinner/loading-spinner';

interface WabaTemplatesDetailsHeaderProps {
  makeWabaAsDefaultApi: (waConfigId: string, active: boolean) => void;
  wabaTemplateList: any;
  toggleWhatsappCatalogue: (
    waconfigId: string,
    enable: boolean,
    provider: string,
    wabaId: string
  ) => void;
  disconnectWabaUser: (id: string) => void;
  reSyncWhatsappCatalogue: (wabaId: string) => void;
  deleteWabaAccountApi: (payload: DeleteWabaAccountRequest) => void;
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
      varient: string;
    }>
  >;
  data: {
    id: string;
    wabaId: string;
    provider: string;
    status?: ConnectedUsersStatusEnum;
    isCatalogueSyncEnable?: boolean;
    isCoexistence?: boolean;
  };
  setOpenWabaDetailsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

export const WabaTemplatesDetailsHeader: React.FC<
  WabaTemplatesDetailsHeaderProps
> = ({
  wabaTemplateList,
  makeWabaAsDefaultApi,
  toggleWhatsappCatalogue,
  setWarningModal,
  disconnectWabaUser,
  reSyncWhatsappCatalogue,
  deleteWabaAccountApi,
  data,
  setOpenWabaDetailsDrawer,
}) => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);

  const wabakebabMenuOptions = (item: {
    id: string;
    wabaId: string;
    provider: string;
    status?: ConnectedUsersStatusEnum;
    isCatalogueSyncEnable?: boolean;
    isCoexistence?: boolean;
  }) => {
    const status = item?.status;
    const id = item?.id;
    const isCatalogueSynced = item?.isCatalogueSyncEnable;
    const isCoexistence = item?.isCoexistence;
    const provider = item?.provider;
    const wabaId = item?.wabaId;
    const isActive =
      status === ConnectedUsersStatusEnum.active ||
      status === ConnectedUsersStatusEnum.WORKING;
    return [
      {
        text: 'View Other Details',
        icon: SHARED_SVGS.ViewEye,
        onClick: () => {
          setOpenWabaDetailsDrawer(true);
        },
      },
      ...(isActive
        ? [
            {
              text: 'Make As Default',
              icon: SHARED_SVGS.RightBlack,
              onClick: () => {
                makeWabaAsDefaultApi(id, true);
              },
            },
          ]
        : []),
      ...(!isCoexistence
        ? [
            {
              text: isCatalogueSynced
                ? 'Disable WhatsApp Catalogue Sync'
                : 'Enable WhatsApp Catalogue Sync',
              icon: isCatalogueSynced
                ? SHARED_SVGS.WhatsAppDisabledIconOutlined
                : SHARED_SVGS.WhatsAppIconOutlined,
              onClick: () => {
                toggleWhatsappCatalogue(
                  id,
                  !isCatalogueSynced,
                  provider,
                  wabaId
                );
              },
            },
          ]
        : []),
      ...(!isCoexistence && isCatalogueSynced
        ? [
            {
              text: 'Resync WhatsApp Catalogue',
              icon: SHARED_SVGS.Synchronize,
              onClick: () => {
                reSyncWhatsappCatalogue(wabaId);
              },
            },
          ]
        : []),
      {
        text: isActive ? 'Disconnect' : 'Connect',
        icon: isActive
          ? SHARED_SVGS.RemoveMinusRedIcon
          : SHARED_SVGS.AcceptTick,
        fontColor: isActive ? '#DD360C' : '#262626',
        onClick: () => {
          if (isActive) {
            setWarningModal({
              open: true,
              heading: `Disconnect WABA Account`,
              description: `Are you sure you want to proceed?`,

              onClick: () => {
                disconnectWabaUser(id);
              },
              varient: 'disconnect',
            });
          } else {
            makeWabaAsDefaultApi(id, true);
          }
        },
      },
      {
        text: 'Delete',
        icon: SHARED_SVGS.DeleteIcon,
        fontColor: '#DD360C',

        onClick: () => {
          setWarningModal({
            open: true,
            heading: `Delete WABA Account`,
            description: `Are you sure you want to proceed?`,

            onClick: () => {
              const payload = {
                params: {
                  sellerWorkspaceId: workspaceId,
                  id: id,
                },
              };
              deleteWabaAccountApi(payload);
            },
            varient: 'delete',
          });
        },
      },
    ];
  };

  return (
    <div className="waba-templates-details-header">
      <div className="waba-templates-details-header-back-button">
        <div className="waba-templates-details-header-back-button-container">
          <img
            src={SHARED_SVGS.LeftArrow}
            width={20}
            height={20}
            alt="back-button"
            className="waba-templates-details-header-back-button-img"
            onClick={() => {
              navigate(`${ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path}`);
            }}
          />
        </div>
        <span className="waba-templates-details-header-back-button-text">
          {wabaTemplateList?.displayName}
        </span>
        {wabaTemplateList?.isDefault && (
          <span className="waba-templates-details-header-back-button-status">
            Default
          </span>
        )}
        {/* <GetStatus
            text={'Default'}
            bgColor={'#D9D9D9'}
            fontColor={'#000000'}
          /> */}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <Button
          variant="outlined"
          style={{
            borderColor: '#32A7E8',
            height: '34px',
            padding: '6px 12px',
          }}
          endIcon={
            <CustomSvg
              svg={Z_SVGS.Refresh}
              colors={{ fill: '#32A7E8' }}
              height={20}
              width={20}
            />
          }
        >
          <GetString
            text="Refresh"
            fontColor="#32A7E8"
            fontSize="16px"
            fontStyle="semibold"
            style={{ textTransform: 'none' }}
          />
        </Button>

        <KebabMenu
          options={wabakebabMenuOptions(data)}
          CamId={''}
          triggerElement={
            <Button
              variant="outlined"
              style={{
                borderColor: '#32A7E8',
                height: '34px',
                padding: '6px 12px',
              }}
              endIcon={<img src={SHARED_SVGS.DownArrowBlue} />}
            >
              <GetString
                text="Actions"
                fontColor="#32A7E8"
                fontSize="16px"
                fontStyle="semibold"
                style={{ textTransform: 'none' }}
              />
            </Button>
          }
        />
      </div>
    </div>
  );
};
