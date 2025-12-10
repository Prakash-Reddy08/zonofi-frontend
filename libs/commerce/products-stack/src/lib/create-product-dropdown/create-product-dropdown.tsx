import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  CustomBeacon,
} from '@zonofi/shared';
import React, { useContext, useEffect, useRef } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActiveTourTooltipIndex,
  getIsTourActive,
  isOpenDrawerProps,
  updateActiveTourTooltipIndex,
  useAppSelector,
  getUserData,
  getWorkspaceId,
  JTBDEventType,
  getIsJTBDTourActive,
  getCurrentTooltipIndex,
  getCurrentTooltipId,
} from '@zonofi/seller-rtk-store';
import './create-product-dropdown.scss';
import { finService } from '@zonofi/seller-rtk-store';

// ✅ Import Material-UI Components
import { Button } from '@mui/material';
import { Text } from 'react-native-paper';

interface CreateProductDropdownProps {
  popup: boolean;
  setPopup: (val: boolean) => any;
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => any;
  goToUploadProduct: () => void;
  setCategoryEdit: (val: boolean) => any;
  setCategoryActionType: (val: string) => void;
  setDeleteProducts?: (val: boolean) => void;
  downloadProductList: () => void;
  setEnableProducts: (val: boolean) => void;
  setDisableProducts: (val: boolean) => void;
  goToUploadProductHistory: () => void;
  setIsOpenDownloads: (val: boolean) => void;
  setShareCatalogueOpen?: (val: boolean) => void;
}

export const CreateProductDropdown: React.FC<CreateProductDropdownProps> = ({
  popup,
  setPopup,
  isOpenDrawer,
  setIsOpenDrawer,
  goToUploadProduct,
  setCategoryEdit,
  setCategoryActionType,
  downloadProductList,
  setEnableProducts,
  setDisableProducts,
  goToUploadProductHistory,
  setIsOpenDownloads,
  setShareCatalogueOpen,
  setDeleteProducts,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const isJTBDTourActive = useAppSelector(getIsJTBDTourActive);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPopup(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div
        className="create-product-button tour-add-product-selector"
        onClick={() => {
          setPopup(!popup);
          dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
          finService.trackEvent(JTBDEventType.PRODUCT_ADD, {
            user_id: userData?.id,
            email: userData?.email,
            name: userData?.firstName + ' ' + userData?.lastName,
            sellerWorkspaceId: workspaceId,
          });
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <SHARED_SVGS.AddCircleUnfilled
              color="#33a7e8"
              width={18}
              height={18}
            />
          }
          endIcon={<img src={SHARED_SVGS.ArrowDownBlue} alt="" />}
          sx={{
            // borderColor: '#78c4ef',
            color: '#33A7E8',
            textTransform: 'none',
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            backgroundColor: popup ? '#e8f4fb' : '#e8f4fb',
            borderColor: popup ? '#78c4ef' : 'transparent',
            '&:hover': {
              backgroundColor: '#e0f2fe',
              borderColor: '#33A7E8',
            },
            fontSize: {
              xs: 14, // Default for extra small screens
              sm: 14, // Small screens
              md: 14, // Medium screens
              lg: 14, // Large screens (up to 1440px)
              xl: 16, // Extra large screens (1441px and above)
            },
          }}
        >
          <span className="primary-font-semibold">Add Product</span>
        </Button>
        {activeTourTooltipIndex === 7 && isTourActive && (
          <CustomBeacon style={{ top: '5%', left: '50%' }} />
        )}
        {currentTooltipIndex === 0 &&
          currentTooltipId === 'add-product' &&
          isJTBDTourActive && (
            <CustomBeacon style={{ top: '30%', left: '63%' }} />
          )}
      </div>
      {popup && (
        <div className="primary-font-regular create-product-pop-up">
          <div
            className="primary-font-regular create-product-pop-up-item tour-product-dropdown-add-button"
            onClick={() => {
              setIsOpenDrawer({
                open: true,
                type: 'new',
              });
              setTimeout(() => {
                dispatch(
                  updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                );
              }, 300);
              setPopup(false);
            }}
          >
            <CustomSvg
              svg={SVGS.AddCircleBlackIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Add Product
            </Text>
            {activeTourTooltipIndex === 8 && isTourActive && (
              <CustomBeacon style={{ top: '25%', left: '70%' }} />
            )}
          </div>
          <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={goToUploadProduct}
          >
            <CustomSvg
              svg={SVGS.BulkUploadIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            {currentTooltipIndex === 0 &&
              currentTooltipId === 'manage-prices' &&
              isJTBDTourActive && (
                <CustomBeacon style={{ top: '30%', left: '80%' }} />
              )}
            <Text
              style={[
                {
                  paddingLeft: 8,
                  fontSize: 16,
                  fontFamily: 'inherit',
                },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Bulk Upload
            </Text>
          </div>
          {/* <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#F0F0F0',
              marginBlock: '4px',
            }}
          /> */}
          <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={goToUploadProductHistory}
          >
            <CustomSvg
              svg={SVGS.UploadHistory}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }]}
            >
              Bulk Upload History
            </Text>
          </div>
          <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={downloadProductList}
          >
            <CustomSvg
              svg={SVGS.Download}
              height={18.5}
              width={18.5}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Download Products
            </Text>
          </div>
          <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={() => {
              setIsOpenDownloads(true);
              setPopup(false);
            }}
          >
            <CustomSvg
              svg={SVGS.UploadHistory}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }]}
            >
              Download History
            </Text>
          </div>
          <div
            className="primary-font-regular create-product-pop-up-item tour-product-dropdown-add-button"
            onClick={() => {
              setShareCatalogueOpen?.(true);
              setPopup(false);
            }}
          >
            <img src={SHARED_SVGS.ShareIcon} alt="" width={18} height={18} />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Share Catalogue
            </Text>
          </div>
          {/* <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#F0F0F0',
              marginBlock: '4px',
            }}
          /> */}
          <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={() => {
              setCategoryEdit(true);
              setCategoryActionType('assign');
              setPopup(false);
            }}
          >
            <div style={{ marginLeft: -3, display: 'flex' }}>
              <CustomSvg
                svg={Z_SVGS.PencilLarge}
                colors={{
                  fill: '#000',
                }}
                height={20}
                width={20}
              />
            </div>

            <Text
              style={[{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }]}
            >
              Assign Category
            </Text>
          </div>
          {/* <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={() => {
              setEnableProducts(true);
              setDisableProducts(false);
              setPopup(false);
            }}
          >
            <CustomSvg
              svg={SVGS.CheckTick}
              colors={{
                fill: '#000',
              }}
              height={18}
              width={18}
            />

            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  color: '#000',
                  paddingLeft: 8,
                },
              ]}
            >
              Enable Products
            </Text>
          </div> */}
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#F0F0F0',
              marginBlock: '4px',
            }}
          />
          {/* <div
            className="primary-font-regular create-product-pop-up-item"
            onClick={() => {
              setDisableProducts(true);
              setEnableProducts(false);
              setPopup(false);
            }}
          >
            <CustomSvg
              //@ts-ignore
              svg={SVGS.BlockSvg}
              colors={{}}
              height={18}
              width={18}
            />

            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  color: '#DD360C',

                  paddingLeft: 8,
                },
              ]}
            >
              Disable Products
            </Text>
          </div> */}
          <div
            className="primary-font-regular create-product-pop-up-item delete"
            onClick={() => {
              setEnableProducts(false);
              setCategoryEdit(false);

              setPopup(false);
              setDeleteProducts && setDeleteProducts(true);
            }}
          >
            <CustomSvg
              //@ts-ignore
              svg={SVGS.DeleteNewIconComponent}
              colors={{}}
              height={18}
              width={18}
            />

            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  color: '#DD360C',

                  paddingLeft: 8,
                },
              ]}
            >
              Delete Products
            </Text>
          </div>
          <div
            className="primary-font-regular create-product-pop-up-item delete"
            onClick={() => {
              setCategoryEdit(true);
              setCategoryActionType('remove');
              setPopup(false);
            }}
          >
            <CustomSvg
              //@ts-ignore
              svg={SVGS.DeleteNewIconComponent}
              colors={{
                fill: '#DD360C',
              }}
              height={18}
              width={18}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  color: '#DD360C',

                  paddingLeft: 8,
                },
              ]}
            >
              Remove Category
            </Text>
          </div>
        </div>
      )}
    </div>
  );
};
