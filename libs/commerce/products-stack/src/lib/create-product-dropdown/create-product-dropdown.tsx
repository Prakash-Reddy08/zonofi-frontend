import {
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Pressable, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Hoverable } from 'react-native-web-hover';
import { SVGS } from '@zonofi/commerce-design-system';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { isOpenDrawerProps } from '@zonofi/seller-rtk-store';
import './create-product-dropdown.scss';

// ✅ Import Material-UI Components
import { Button } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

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

  React.useEffect(() => {
    (window as any).setAddProductMenu = setPopup;
  }, []);

  return (
    <Hoverable>
      {({ hovered }) => (
        <CustomPopUp
          open={popup}
          onOpen={() => setPopup(true)}
          onClose={() => setPopup(false)}
          // icon={
          //   <View
          //     style={[
          //       styles.buttonStyle,
          //       {
          //         width: 144,
          //         backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
          //         borderColor: hovered || popup ? '#78c4ef' : '#e8f4fb',
          //       },
          //     ]}
          //   >
          //     <View
          //       style={{
          //         // backgroundColor: '#33A7E8',
          //         // borderRadius: 15,
          //         flexDirection: 'row',
          //         justifyContent: 'center',
          //         alignItems: 'flex-end',
          //         marginRight: 6,
          //         height: 20,
          //         width: 20,
          //       }}
          //     >
          //       {/* <span style={{ color: '#fff' }}>+</span> */}
          //       <Icon
          //         type={'feather'}
          //         name={'plus-circle'}
          //         size={20}
          //         color={'#33A7E8'}
          //         style={{
          //           fontWeight: 'bold',
          //         }}
          //       />
          //     </View>
          //     <Text
          //       style={{
          //         color: '#33A7E8',
          //         fontFamily: theme.fontConfig.semiBold.fontFamily,
          //         fontSize: 16,
          //       }}
          //     >
          //       Add Products
          //     </Text>
          //   </View>
          // }
          icon={
            <Button
              variant="outlined"
              startIcon={<AddCircleOutlineIcon />} // MUI Icon
              endIcon={<img src={SHARED_SVGS.ArrowDownBlue} alt="" />}
              className="product-button"
              sx={{
                // borderColor: '#78c4ef',
                color: '#33A7E8',
                textTransform: 'none',
                // fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                '&:hover': {
                  backgroundColor: '#e0f2fe',
                  borderColor: '#33A7E8',
                },
                backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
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
            // marginHorizontal: 2,
            // marginVertical: 4,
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
            <View
              style={{
                backgroundColor: theme.dropDown.background,
                borderWidth: 1,
                borderColor: colors.chineseWhite.primary,
                borderRadius: 6,
                borderStyle: 'solid',
                paddingVertical: 8,
              }}
            >
              <div className="products-list-add-product-bulk-upload-button">
                <Hoverable>
                  {({ hovered }) => (
                    <Pressable
                      onPress={() => {
                        setIsOpenDrawer({
                          open: true,
                          type: 'new',
                        });
                        setPopup(false);
                      }}
                      style={{
                        flexDirection: 'row',
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                        borderColor: hovered ? '#78c4ef' : 'transparent',
                        alignItems: 'center',
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.AddCircle}
                        colors={{
                          fill: hovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                        width={18}
                        height={18}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Add Product
                      </Text>
                    </Pressable>
                  )}
                </Hoverable>
                <Hoverable>
                  {({ hovered }) => (
                    <Pressable
                      onPress={goToUploadProduct}
                      style={{
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                        borderColor: hovered ? '#78c4ef' : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SVGS.UploadFileLarge}
                          colors={{
                            fill: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color: hovered
                                ? theme.text.primary
                                : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 10,
                            },
                          ]}
                        >
                          Bulk Upload
                        </Text>
                      </View>
                    </Pressable>
                  )}
                </Hoverable>
              </div>

              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    onPress={goToUploadProductHistory}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.UploadHistory}
                        colors={{
                          fill: hovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Bulk Upload History
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setCategoryEdit(true);
                      setCategoryActionType('assign');
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          svg={Z_SVGS.PencilLarge}
                          colors={{
                            fill: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                          }}
                          height={25}
                          width={25}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Assign Category
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    onPress={downloadProductList}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.Download}
                        height={18.5}
                        width={18.5}
                        colors={{
                          fill: hovered
                            ? theme.text.primary
                            : theme.text.primary,
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Download Products
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setEnableProducts(true);
                      setDisableProducts(false);
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          svg={SVGS.CheckTick}
                          colors={{
                            fill: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                          }}
                          height={25}
                          width={25}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Enable Products
                      </Text>
                    </View>
                  </Pressable>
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
                {({ hovered }) => (
                  <Pressable
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#fcebe7' : 'transparent',
                    }}
                    onPress={() => {
                      setDisableProducts(true);
                      setEnableProducts(false);
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          //@ts-ignore
                          svg={SVGS.BlockSvg}
                          colors={{}}
                          height={22}
                          width={22}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Disable Products
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#fcebe7' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setCategoryEdit(true);
                      setCategoryActionType('remove');
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          //@ts-ignore
                          svg={SVGS.DeleteNewIconComponent}
                          colors={{
                            fill: '#DD360C',
                          }}
                          height={22}
                          width={22}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered
                              ? theme.text.primary
                              : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            paddingLeft: 10,
                          },
                        ]}
                      >
                        Remove Category
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
            </View>
          }
        />
      )}
    </Hoverable>
  );
};

const styles = EStyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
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
  },
});
