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
        <Tooltip title="Edit" arrow>
          <div className="editIcon">
            <SHARED_SVGS.EditIcon
              color={'black'}
              className="edit-button-product"
              width={17}
              height={17}
              style={{
                cursor: 'pointer',
                padding: 8,
              }}
              onClick={() =>
                editScheme && schemeDetails?.id && editScheme(schemeDetails?.id)
              }
            />
          </div>
        </Tooltip>
        <Tooltip title="Close" arrow>
          <div className="closeIcon">
            <CustomSvg
              svg={SHARED_SVGS.CloseIconNewComp}
              colors={{
                fill: '#000',
              }}
              style={{
                cursor: 'pointer',
                padding: 8,
              }}
              onClick={() => closeDrawer()}
              className="close-button-product"
            />
          </div>
        </Tooltip>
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
          // paddingRight: 3,
          // paddingLeft: 3,
          // paddingTop: 2,
          // paddingBottom: 2,
          padding: '4px 8px',
          width: 'fit-content',
          gap: 2,
          // ...value.styles,
        }}
      >
        {/* <img src={value.image} style={{ height: 16, width: 16 }} alt="" /> */}
        <p
          style={{
            ...theme.fontConfig.regular,
            fontSize: 12,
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
