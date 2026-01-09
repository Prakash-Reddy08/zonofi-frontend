import {
  CustomPopUp,
  CustomSvg,
  colors,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
interface CreateCampaignDropdownProps {
  setOpenUploadDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  selectAndSearchClick?: React.Dispatch<React.SetStateAction<boolean>>;
  type: 'Customer' | 'Product' | 'Team Member';
  isButton?: boolean;
}
export const CreateCampaignDropdown: React.FC<CreateCampaignDropdownProps> = ({
  setOpenUploadDrawer,
  selectAndSearchClick,
  type,
  isButton = false,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return isButton ? (
    <div
      style={{
        maxHeight: 32,
        borderRadius: 4,
        border: '1px solid #32A7E8',
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenter,
        padding: '6px 12px',
        margin: '0px, 4px',
        cursor: 'pointer',
      }}
      onClick={() => {
        selectAndSearchClick && selectAndSearchClick(true);
      }}
    >
      <img
        alt="add-circle"
        src={SHARED_SVGS.AddCircle}
        width="20px"
        height="20px"
        style={{ marginTop: '2px' }}
      />
      <div
        style={{
          color: '#32A7E8',
          fontSize: 14,
        }}
        className="primary-font-bold"
      >
        &nbsp;&nbsp;Add&nbsp;&nbsp;{type}
      </div>
    </div>
  ) : (
    <CustomPopUp
      icon={
        <div
          style={{
            maxHeight: 32,
            borderRadius: 4,
            border: '1px solid #32A7E8',
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            padding: '6px 12px',
            margin: '0px, 4px',
            cursor: 'pointer',
          }}
        >
          <img
            alt="add-circle"
            src={SHARED_SVGS.AddCircle}
            width="20px"
            height="20px"
            style={{ marginTop: '2px' }}
          />
          <div
            style={{
              color: '#32A7E8',
              fontSize: 14,
            }}
            className="primary-font-bold"
          >
            &nbsp;&nbsp;Select&nbsp;&nbsp;
          </div>
          {isOpen ? (
            <img src={SVGS.DropdownUpArrow} />
          ) : (
            <img src={SVGS.DropdownDownArrow} />
          )}
        </div>
      }
      open={isOpen}
      event="click"
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
      position={['bottom left', 'bottom right']}
      arrow={false}
      content={
        <div
          style={{
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.chineseWhite.primary,
            borderRadius: 6,
            borderStyle: 'solid',
            height: 'auto',
            paddingBottom: 4,
          }}
        >
          <div
            className="select-customers-container"
            onClick={() => {
              selectAndSearchClick(true);
              setIsOpen(false);
            }}
          >
            <CustomSvg
              svg={SVGS.SearchLarge}
              height={16}
              width={16}
              colors={{ fill: '#000' }}
            />
            <div
              style={{
                paddingLeft: 8,
                fontSize: 16,
              }}
              className="primary-font-regular"
            >
              Search and Select {type}s
            </div>
          </div>
          {type === 'Customer' ? (
            <div
              className="select-customers-container"
              onClick={() => {
                setOpenUploadDrawer && setOpenUploadDrawer(true);
                setIsOpen(false);
              }}
            >
              <img
                src={SHARED_SVGS.FileUpload}
                style={{ width: 16, height: 16 }}
              />
              {/* <CustomSvg
                svg={}
                height={16}
                width={16}
                colors={{ fill: '#000 }}
              /> */}
              <div
                style={{
                  paddingLeft: 8,
                  fontSize: 16,
                }}
                className="primary-font-regular"
              >
                Upload from File
              </div>
            </div>
          ) : null}
        </div>
      }
    />
  );
};
