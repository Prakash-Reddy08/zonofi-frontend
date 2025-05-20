import {
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, {
  useContext,
  useEffect,
  useState,
  CSSProperties,
  useRef,
} from 'react';
import { Hoverable } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActiveTourTooltipIndex,
  isOpenDrawerProps,
  updateActiveTourTooltipIndex,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import './create-product-dropdown.scss';

// ✅ Import Material-UI Components
import { Button } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Text } from 'react-native-paper';
import { StyleSheet } from 'react-native';

interface CreateProductDropdownProps {
  popup: boolean;
  setPopup: (val: boolean) => any;
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => any;
  goToUploadProduct: () => void;
  setCategoryEdit: (val: boolean) => any;
  setCategoryActionType: (val: string) => void;
  downloadProductList: () => void;
  setEnableProducts: (val: boolean) => void;
  setDisableProducts: (val: boolean) => void;
  goToUploadProductHistory: () => void;
  setIsOpenDownloads: (val: boolean) => void;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);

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

  useEffect(() => {
    if (popup) {
      if (activeTourTooltipIndex === 7) {
        let el;
        dispatch(updateIsTourActive(false));
        let waitForElement = setInterval(() => {
          el = document.querySelector('.tour-product-dropdown-add-button');
          if (el) {
            console.log('found element after add product : ', el);
            dispatch(updateIsTourActive(true));
            clearInterval(waitForElement);
          }
        }, 300);
      }
    }
    if (activeTourTooltipIndex === 8 && isOpenDrawer.open) {
      let el;
      dispatch(updateIsTourActive(false));
      let waitForElement = setInterval(() => {
        el = document.querySelector('.create-product-auto-fill-data');
        if (el) {
          console.log('found element after add product click : ', el);
          dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
          clearInterval(waitForElement);
        }
      }, 300);
    }
    if (activeTourTooltipIndex === 9 && isOpenDrawer.open) {
      dispatch(updateIsTourActive(true));
    }
  }, [activeTourTooltipIndex, popup, isOpenDrawer]);

  return (
    <div ref={dropdownRef}>
      <div
        className="create-product-button tour-add-product-selector"
        onClick={() => {
          setPopup(!popup);
          dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <img
              src={SHARED_SVGS.AddCircleIconBlue}
              width={18}
              height={18}
              alt=""
            />
          }
          //   endIcon={
          //     <img
          //       src={SHARED_SVGS.ArrowDownBlue}
          //       alt=""
          //       style={{
          //         transition: 'transform 0.3s ease',
          //         transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
          //       }}
          //     />
          //   }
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
      </div>
      {popup && (
        <div className="create-product-pop-up">
          <div
            className="create-product-pop-up-item tour-product-dropdown-add-button"
            onClick={() => {
              setIsOpenDrawer({
                open: true,
                type: 'new',
              });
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
                { paddingLeft: 8, fontSize: 16 },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Add Product
            </Text>
          </div>
          <div
            className="create-product-pop-up-item"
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
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16 },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Bulk Upload
            </Text>
          </div>
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#F0F0F0',
              marginBlock: '4px',
            }}
          />
          <div
            className="create-product-pop-up-item"
            onClick={goToUploadProductHistory}
          >
            <CustomSvg
              svg={SVGS.UploadHistory}
              colors={{
                fill: '#000',
              }}
            />
            <Text style={[{ paddingLeft: 8, fontSize: 16 }]}>
              Bulk Upload History
            </Text>
          </div>
          <div
            className="create-product-pop-up-item"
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
                { paddingLeft: 8, fontSize: 16 },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Download Products
            </Text>
          </div>
          <div
            className="create-product-pop-up-item"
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
            <Text style={[{ paddingLeft: 8, fontSize: 16 }]}>
              Download History
            </Text>
          </div>
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#F0F0F0',
              marginBlock: '4px',
            }}
          />
          <div
            className="create-product-pop-up-item"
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

            <Text style={[{ paddingLeft: 8, fontSize: 16 }]}>
              Assign Category
            </Text>
          </div>
          <div
            className="create-product-pop-up-item"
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
                { paddingLeft: 8, fontSize: 16 },
                {
                  color: '#000',
                  paddingLeft: 8,
                },
              ]}
            >
              Enable Products
            </Text>
          </div>
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#F0F0F0',
              marginBlock: '4px',
            }}
          />
          <div
            className="create-product-pop-up-item"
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
                { paddingLeft: 8, fontSize: 16 },
                {
                  color: '#DD360C',

                  paddingLeft: 8,
                },
              ]}
            >
              Disable Products
            </Text>
          </div>
          <div
            className="create-product-pop-up-item"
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
                { paddingLeft: 8, fontSize: 16 },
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

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    gap: 4,
    flexDirection: 'row',
    display: 'flex',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  addActionSubHeaderContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
  },
});
