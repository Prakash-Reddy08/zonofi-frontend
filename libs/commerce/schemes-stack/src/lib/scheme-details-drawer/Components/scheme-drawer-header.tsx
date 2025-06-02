import React from 'react';
import { Scheme } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import './scheme-styles.scss';
import { getToolTipMap } from '../../scheme-list/scheme-list';
import { theme } from '@zonofi/common';
interface SchemeDrawerHeaderProps {
  closeDrawer: () => void;
  schemeName: string | number | undefined | null;
  schemeDetails: Scheme | undefined;
  editScheme?: (id: number) => void;
}

export const SchemeDrawerHeader: React.FC<SchemeDrawerHeaderProps> = ({
  closeDrawer,
  schemeName,
  schemeDetails,
  editScheme,
}) => {
  return (
    <div className="scheme-header-container">
      <div className="scheme-header-container-left">
        <span className="scheme-header-container-left-title">{schemeName}</span>
        {schemeDetails && getToolTip(schemeDetails)}
      </div>
      <div className="scheme-header-container-right">
        <CustomSvg
          svg={SHARED_SVGS.EditPencilBlackComp}
          colors={{
            fill: 'black',
          }}
          className="edit-button-product"
          style={{
            height: 20,
            cursor: 'pointer',
            padding: 8,
            width: 20,
          }}
          onClick={() =>
            editScheme && schemeDetails?.id && editScheme(schemeDetails?.id)
          }
        />
        <CustomSvg
          svg={SHARED_SVGS.CloseIconNewComp}
          colors={{
            fill: '#000',
          }}
          style={{
            height: 20,
            cursor: 'pointer',
            padding: 8,
            width: 20,
          }}
          onClick={() => closeDrawer()}
          className="close-button-product"
        />
      </div>
    </div>
  );
};

const getToolTip = (scheme: Scheme) => {
  const value = getToolTipMap(scheme);
  return (
    <Tooltip title={value.title}>
      <div
        style={{
          backgroundColor: value.bgColor,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          paddingRight: 3,
          paddingLeft: 3,
          paddingTop: 2,
          paddingBottom: 2,
          width: '5vw',
          gap: 2,
        }}
      >
        <img src={value.image} style={{ height: 16, width: 16 }} alt="" />
        <p
          style={{
            ...theme.fontConfig.regular,
            fontSize: 10,
            color: value.color,
            margin: 0,
            padding: 0,
          }}
        >
          {value.text}
        </p>
      </div>
    </Tooltip>
  );
};
