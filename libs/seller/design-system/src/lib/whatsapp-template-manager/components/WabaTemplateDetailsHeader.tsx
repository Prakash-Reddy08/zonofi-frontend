import React from 'react';
import {
  ALL_ROUTES,
  CustomSvg,
  Hoverable,
  SHARED_SVGS,
  Tooltip,
} from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  dispatch,
  clearAppliedFilter,
  updateRefreshTemplateList,
  getIsTemplateListLoading,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TouchableOpacity } from 'react-native';
import { Z_SVGS } from '../../assets';
import { Spinner } from '../../loading-spinner/loading-spinner';

export const WabaTemplatesDetailsHeader: React.FC<any> = ({
  wabaTemplateList,
  onRefreshTemplate,
}) => {
  const navigate = useNavigate();
  const isTemplateListLoading = useAppSelector(getIsTemplateListLoading);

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
        <Tooltip title="Refresh">
          <Hoverable>
            {(hovered) => (
              <TouchableOpacity
                style={[
                  // {
                  //   ...styles.refresh,
                  // },
                  {
                    paddingHorizontal: 5,
                    // backgroundColor: iconViewColor,
                    // borderColor: iconViewColor,
                  },
                ]}
                onPress={() => {
                  dispatch(clearAppliedFilter());
                  dispatch(updateRefreshTemplateList(true));
                  onRefreshTemplate();
                }}
              >
                {isTemplateListLoading ? (
                  <Spinner
                    color="#32A7E8"
                    size="small"
                    key={'refreshSpinner'}
                  />
                ) : (
                  <CustomSvg
                    svg={Z_SVGS.Refresh}
                    colors={{ fill: hovered ? '#32A7E8' : '#262626' }}
                    height={24}
                    width={24}
                  />
                )}
              </TouchableOpacity>
            )}
          </Hoverable>
        </Tooltip>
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
          />
        </Button>
      </div>
    </div>
  );
};
