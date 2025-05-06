import {
  CustomPopUp,
  CustomSvg,
  ThemeContext,
  colors,
  Environment,
  SHARED_SVGS,
} from '@zonofi/shared';
import React, { useState, useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
interface CreateCampaignDropdownProps {
  setOpenUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  selectAndSearchClick: React.Dispatch<React.SetStateAction<boolean>>;
  type: 'Customer' | 'Product';
}
export const CreateCampaignDropdown: React.FC<CreateCampaignDropdownProps> = ({
  setOpenUploadDrawer,
  selectAndSearchClick,
  type,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <CustomPopUp
      icon={
        <div
          style={{
            maxWidth: 90,
            maxHeight: 32,
            borderWidth: 1,
            borderRadius: 4,
            borderColor: '#32A7E8',
            display: 'flex',
            flexDirection: 'row',
            marginLeft: 6,
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              color: '#32A7E8',
              fontSize: 14,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontWeight: theme.fontConfig.semiBold.fontWeight,
            }}
          >
            Select&nbsp;&nbsp;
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
            backgroundColor: theme.dropDown.background,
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
              colors={{ fill: theme.text.primary }}
            />
            <div
              style={{
                paddingLeft: 8,
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Search and Add {type}s
            </div>
          </div>
          {type === 'Customer' ? (
            <div
              className="select-customers-container"
              onClick={() => {
                setOpenUploadDrawer(true);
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
                colors={{ fill: theme.text.primary }}
              /> */}
              <div
                style={{
                  paddingLeft: 8,
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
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
