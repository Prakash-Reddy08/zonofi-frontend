import {
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState, CSSProperties } from 'react';
import { Hoverable } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActiveTourTooltipIndex,
  isOpenDrawerProps,
  updateActiveTourTooltipIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import './create-product-dropdown.scss';

// ✅ Import Material-UI Components
import { Button } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useLocation, useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();
  const location = useLocation();
  const locationStates = location?.state;

  const [locationState, setLocationState] = useState<any>(location?.state);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);

  React.useEffect(() => {
    (window as any).setAddProductMenu = setPopup;
  }, []);

  useEffect(() => {
    if (locationStates) setLocationState(location?.state);
  }, []);

  useEffect(() => {
    if (popup) {
      const timeout = setTimeout(() => {
        const el = document.querySelector('.add-products-button');
        if (el) {
          const clickHandler = () => {
            // setIsOpenDrawer({ open: true, type: 'new' });

            const waitTime = setInterval(() => {
              const nextEl = document.querySelector(
                '.create-product-auto-fill-data'
              );
              if (nextEl) {
                console.log('next el found : ', nextEl, isOpenDrawer.open);
                dispatch(
                  updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                );
                clearInterval(waitTime); // Now it's cleared correctly
              } else {
                console.log('next el not found');
              }
            }, 300);
          };

          el.addEventListener('click', clickHandler);

          return () => {
            el.removeEventListener('click', clickHandler);
          };
        } else {
          console.warn('Element not found yet');
          return () => {};
        }
      }, 100); // Portal-safe delay

      return () => clearTimeout(timeout);
    }
    return () => {};
  }, [popup, activeTourTooltipIndex, dispatch]);

  return (
    <Hoverable>
      {(isHovered) => (
        <CustomPopUp
          open={popup}
          onOpen={() => {
            setPopup(true);
            dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
          }}
          onClose={() => setPopup(false)}
          icon={
            <Button
              variant="outlined"
              startIcon={<AddCircleOutlineIcon />} // MUI Icon
              endIcon={<img src={SHARED_SVGS.ArrowDownBlue} alt="" />}
              className="product-button joyride-add-product-selector"
              sx={{
                // borderColor: '#78c4ef',
                color: '#33A7E8',
                textTransform: 'none',
                // fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                borderColor: isHovered || popup ? '#78c4ef' : 'transparent',
                '&:hover': {
                  backgroundColor: '#e0f2fe',
                  borderColor: '#33A7E8',
                },
                backgroundColor: isHovered || popup ? '#e8f4fb' : '#e8f4fb',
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
          }
          iconStyles={{
            padding: 4,
            fontFamily: theme.fontConfig.bold.fontFamily,
            color: colors.steelBlue.color,
            cursor: 'pointer',
            flexDirection: 'row',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            borderRadius: 4,
          }}
          event="click"
          arrow={false}
          position={['bottom right', 'bottom right']}
          content={
            <div
              style={{
                backgroundColor: theme.dropDown.background,
                borderWidth: 1,
                borderColor: colors.chineseWhite.primary,
                borderRadius: 6,
                borderStyle: 'solid',
                paddingBlock: 8,
                paddingInline: 4,
              }}
            >
              <Hoverable>
                {(isHovered) => (
                  <div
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
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.AddCircle}
                        colors={{
                          fill: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                        width={18}
                        height={18}
                      />
                      <div
                        style={{
                          ...styles.listText,
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Add Product
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(isHovered) => (
                  <div
                    onClick={goToUploadProduct}
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.UploadFileLarge}
                        colors={{
                          fill: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                      />
                      <div
                        style={{
                          ...styles.listText,
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Bulk Upload
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>

              <Hoverable>
                {(isHovered) => (
                  <div
                    onClick={goToUploadProductHistory}
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.UploadHistory}
                        colors={{
                          fill: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                      />
                      <div
                        style={{
                          ...styles.listText,
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Bulk Upload History
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(isHovered) => (
                  <div
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                    onClick={() => {
                      setCategoryEdit(true);
                      setCategoryActionType('assign');
                      setPopup(false);
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ marginLeft: -3 }}>
                        <CustomSvg
                          svg={Z_SVGS.PencilLarge}
                          colors={{
                            fill: isHovered
                              ? theme.text.primary
                              : theme.text.primary,
                          }}
                          height={25}
                          width={25}
                        />
                      </div>

                      <div
                        style={{
                          ...styles.listText,
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Assign Category
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(isHovered) => (
                  <div
                    onClick={downloadProductList}
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.Download}
                        height={18.5}
                        width={18.5}
                        colors={{
                          fill: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                      />
                      <div
                        style={{
                          ...styles.listText,
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Download Products
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(isHovered) => (
                  <div
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                    onClick={() => {
                      setEnableProducts(true);
                      setDisableProducts(false);
                      setPopup(false);
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ marginLeft: -3 }}>
                        <CustomSvg
                          svg={SVGS.CheckTick}
                          colors={{
                            fill: isHovered
                              ? theme.text.primary
                              : theme.text.primary,
                          }}
                          height={25}
                          width={25}
                        />
                      </div>

                      <div
                        style={{
                          ...styles.listText,
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Enable Products
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>
              <div
                style={{
                  width: '100%',
                  height: '1px',
                  backgroundColor: '#F0F0F0',
                  marginBlock: '4px',
                }}
              />
              <Hoverable>
                {(isHovered) => (
                  <div
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                    onClick={() => {
                      setDisableProducts(true);
                      setEnableProducts(false);
                      setPopup(false);
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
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
                          color: isHovered
                            ? theme.text.primary
                            : theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          paddingLeft: 10,
                        }}
                      >
                        Disable Products
                      </div>
                    </div>
                  </div>
                )}
              </Hoverable>
              <Hoverable>
                {(isHovered) => (
                  <div
                    style={{
                      backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
                      borderColor: isHovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                      padding: '4px 8px',
                    }}
                    onClick={() => {
                      setCategoryEdit(true);
                      setCategoryActionType('remove');
                      setPopup(false);
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        padding: '2px 4px',
                        alignItems: 'center',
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
                        color: isHovered
                          ? theme.text.primary
                          : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        paddingLeft: 10,
                      }}
                    >
                      Remove Category
                    </div>
                  </div>
                )}
              </Hoverable>
            </div>
          }
        />
      )}
    </Hoverable>
  );
};

const styles = {
  listItem: {
    paddingInline: 14,
    paddingBlock: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  } as CSSProperties,
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  } as CSSProperties,
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  } as CSSProperties,
  button: {
    paddingBlock: 10,
    borderRadius: 10,
    paddingInline: 15,
  } as CSSProperties,
  headerContainer: {
    marginVertical: 10,
    paddingBlock: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  } as CSSProperties,
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  } as CSSProperties,
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  } as CSSProperties,
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
  } as CSSProperties,
};
