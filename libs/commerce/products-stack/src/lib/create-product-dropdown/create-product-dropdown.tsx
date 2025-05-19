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
import { useLocation, useNavigate } from 'react-router-dom';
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

  React.useEffect(() => {
    (window as any).setAddProductMenu = setPopup;
  }, []);

  useEffect(() => {
    if (activeTourTooltipIndex === 6) {
      let el;
      dispatch(updateIsTourActive(false));
      let waitForElement = setInterval(() => {
        el = document.querySelector('.add-products-button');
        if (el) {
          console.log('found element : ', el);
          dispatch(updateIsTourActive(true));
          clearInterval(waitForElement);
        }
      }, 300);
    }
    if (activeTourTooltipIndex === 8) {
      let el;
      dispatch(updateIsTourActive(false));
      let waitForElement = setInterval(() => {
        el = document.querySelector('.create-product-auto-fill-data');
        if (el) {
          console.log('found element : ', el);
          dispatch(updateIsTourActive(true));
          clearInterval(waitForElement);
        }
      }, 300);
    }
  }, [activeTourTooltipIndex, popup]);

  return (
    <div ref={dropdownRef}>
      <div
        className="create-product-button .joyride-add-product-selector"
        onClick={() => {
          setPopup(!popup);
          dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
        }}
      >
        <Button
          variant="outlined"
          startIcon={<AddCircleOutlineIcon />} // MUI Icon
          endIcon={<img src={SHARED_SVGS.ArrowDownBlue} alt="" />}
          className="product-button joyride-add-product-selector"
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
          Add Products
        </Button>
      </div>
      {popup && (
        <div className="create-product-pop-up">
          <div
            className="create-product-popup-item product-list-add-product-button-text tour-product-add-button-selector"
            onClick={() => {
              setIsOpenDrawer({
                open: true,
                type: 'new',
              });
              setPopup(false);
              dispatch(
                updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
              );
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
                styles.listText,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              Add Product
            </Text>
          </div>
          <div
            className="create-customer-pop-up-item"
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
            <div
              style={{
                ...styles.listText,
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingLeft: 10,
              }}
            >
              Bulk Upload
            </div>
          </div>

          <div
            className="create-customer-pop-up-item"
            onClick={goToUploadProductHistory}
          >
            <CustomSvg
              svg={SVGS.UploadHistory}
              colors={{
                fill: '#000',
              }}
            />
            <div
              style={{
                ...styles.listText,
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingLeft: 10,
              }}
            >
              Bulk Upload History
            </div>
          </div>
          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setCategoryEdit(true);
              setCategoryActionType('assign');
              setPopup(false);
            }}
          >
            <div style={{ marginLeft: -3 }}>
              <CustomSvg
                svg={Z_SVGS.PencilLarge}
                colors={{
                  fill: '#000',
                }}
                height={25}
                width={25}
              />
            </div>

            <div
              style={{
                ...styles.listText,
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingLeft: 10,
              }}
            >
              Assign Category
            </div>
          </div>
          <div
            className="create-customer-pop-up-item"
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
            <div
              style={{
                ...styles.listText,
                color: '#000',
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingLeft: 10,
              }}
            >
              Download Products
            </div>
          </div>
          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setEnableProducts(true);
              setDisableProducts(false);
              setPopup(false);
            }}
          >
            <div style={{ marginLeft: -3 }}>
              <CustomSvg
                svg={SVGS.CheckTick}
                colors={{
                  fill: '#000',
                }}
                height={25}
                width={25}
              />
            </div>

            <div
              style={{
                ...styles.listText,
                color: '#000',
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingLeft: 10,
              }}
            >
              Enable Products
            </div>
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
            className="create-customer-pop-up-item"
            onClick={() => {
              setDisableProducts(true);
              setEnableProducts(false);
              setPopup(false);
            }}
          >
            <div style={{ marginLeft: -3 }}>
              <CustomSvg
                //@ts-ignore
                svg={SVGS.BlockSvg}
                colors={{}}
                height={22}
                width={22}
              />
            </div>

            <div
              style={{
                ...styles.listText,
                color: '#000',
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingLeft: 10,
              }}
            >
              Disable Products
            </div>
          </div>
          <div
            className="create-customer-pop-up-item"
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
              height={22}
              width={22}
            />
          </div>

          <div
            style={{
              ...styles.listText,
              color: '#000',
              fontFamily: theme.fontConfig.regular.fontFamily,
              paddingLeft: 10,
            }}
          >
            Remove Category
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
