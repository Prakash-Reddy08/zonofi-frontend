import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getNavigateFunctions,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSvg,
  ThemeContext,
  colors,
  CUSTOMER_COMMERCE_APP_ROUTES,
  Environment,
} from '@zonofi/shared';
import React, { useContext, useState, useRef } from 'react';
import Popup from 'reactjs-popup';
import { Pressable, Text, View } from 'react-native';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Hoverable } from 'react-native-web-hover';
import { IoSearchOutline } from "react-icons/io5";
import { BsUpload } from "react-icons/bs";

export interface CreateOrderDropdownProps {
  isCfa?: boolean;
  showCheckbox?:boolean;
  setHandleCheckBox?: (value: boolean) => void
}

export const CreateOrderDropdown: React.FC<CreateOrderDropdownProps> = ({
  isCfa = false,
  setHandleCheckBox,
  showCheckbox
}) => {
  const themeContext = useContext(ThemeContext);
  const { theme } = themeContext;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const userType = useGetLoggedInUserType();
  const navigate = useNavigate();
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const selectedPrincipalName = useAppSelector(
    getPrincipalWorkspaceDetails
  ).spaceName;
  const goToUploadOrder = () => {
    dispatch(updateHeaderVisible(false));
    navigateFunctions.navigateToUploadOrderFromCreateOrderDropdown();
  };
  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    navigateFunctions.navigateToManualOrderFromCreateOrderDropdown();
  };

  const goToRecommendedProducts = () => {
    navigate(
      CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(selectedPrincipalName),
      {
        state: { selectedTab: 1 },
      }
    );
  };

  // const handleAssignTags = () => {
  //   setShowCheckboxes(true);
  // };

  const [headerOpened, setHeaderOpened] = useState(false);
  // const [showCheckboxes, setShowCheckboxes] = useState(false);
  const popupRef = useRef<{ close: () => void } | null>(null);

  return (
    <CustomPopUp
      icon={
        isPharmConnect ? (
          <>
            Create Order&nbsp;&nbsp;
            <CustomSvg
              svg={SVGS.DropDown}
              colors={{
                fill: isCfa ? colors.white.color : colors.steelBlue.color,
              }}
            />
          </>
        ) : (
          // <View
          //   style={{
          //     backgroundColor: '#E8F4FA',
          //     borderWidth: 2,
          //     borderColor: '#2C9AD9',
          //     borderRadius: 4,
          //     borderStyle: 'solid',
          //     padding: 8,
          //     flexDirection: 'row',
          //     alignItems: 'center',
          //   }}
          // >
          //   <Text
          //     style={{
          //       color: '#2C9AD9',
          //       fontSize: 15,
          //       fontFamily: theme.fontConfig.bold.fontFamily,
          //       fontWeight: theme.fontConfig.semiBold.fontWeight,
          //     }}
          //   >
          //     Create Order&nbsp;&nbsp;
          //   </Text>
          //   <CustomSvg
          //     svg={SVGS.SmallDropdown}
          //     width={10}
          //     height={8}
          //     colors={{
          //       fill: '#2C9AD9',
          //     }}
          //   />
          // </View>
          <Button
            variant="outlined"
            startIcon={<AddCircleOutlineIcon />}
            sx={{
              color: '#33A7E8',
              textTransform: 'none',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginRight: '4px',
              marginLeft: '4px',
              backgroundColor: headerOpened ? '#e8f4fb' : '#e8f4fb',
              borderColor: headerOpened ? '#78c4ef' : 'transparent',
              '&:hover': {
                backgroundColor: '#e0f2fe',
                borderColor: '#33A7E8',
              },
              fontSize: {
                xs: 14,  // Default for extra small screens
                sm: 14,  // Small screens
                md: 14,  // Medium screens
                lg: 14,  // Large screens (up to 1440px)
                xl: 16,  // Extra large screens (1441px and above)
              },
            }}

          >
            Create Order
          </Button>
        )
      }
      iconStyles={{
        paddingHorizontal: 0,
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: isCfa ? colors.white.color : colors.steelBlue.color,
        cursor: 'pointer',
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        backgroundColor: isCfa
          ? colors.steelBlue.color
          : headerOpened
            ? theme.dropDown.primary
            : 'inherit',
        borderRadius: 4,
      }}
      event="click"
      arrow={false}
      popupRef={popupRef}
      onOpen={() => setHeaderOpened(true)}
      onClose={() => setHeaderOpened(false)}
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
          <Hoverable>
            {({ hovered }) => (
              <Pressable onPress={goToProductsPage}
                style={{
                  backgroundColor:
                    hovered
                      ? '#e8f4fb'
                      : 'transparent',
                  borderColor:
                    hovered
                      ? '#78c4ef'
                      : 'transparent',
                }}
              >
                <View style={[styles.listItem]}>
                  {/* <CustomSvg
                    svg={SVGS.SearchLarge}
                    height={16}
                    width={16}
                    colors={{ fill: theme.text.primary }}
                  /> */}
                  <IoSearchOutline
                    name="magnify"
                    size={20}
                    color={hovered ? '#33A7E8' : theme.text.primary}
                  />
                  <Text
                    // style={[
                    //   styles.listText,
                    //   {
                    //     color: theme.text.primary,
                    //     fontFamily: theme.fontConfig.regular.fontFamily,
                    //   },
                    // ]}
                    style={[
                      styles.listText,
                      {
                        color:
                          hovered
                            ? '#33A7E8'
                            : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    Search and Add Products
                  </Text>
                </View>
              </Pressable>
            )}
          </Hoverable>
          {/* {isPharmConnect && ( */}
          <Hoverable>
            {({ hovered }) => (
              <Pressable onPress={goToUploadOrder}
                style={{
                  backgroundColor:
                    hovered
                      ? '#e8f4fb'
                      : 'transparent',
                  borderColor:
                    hovered
                      ? '#78c4ef'
                      : 'transparent',
                }}>
                <View style={[styles.listItem]}>
                  {/* <CustomSvg
                    svg={SVGS.UploadIcon}
                    height={16}
                    width={16}
                    colors={{ fill: theme.text.primary }}
                  /> */}
                  <BsUpload
                    name="magnify"
                    size={20}
                    color={hovered ? '#33A7E8' : theme.text.primary}
                  />
                  <Text
                    style={[
                      styles.listText,
                      {
                        color:
                          hovered
                            ? '#33A7E8'
                            : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    Upload File
                  </Text>
                </View>
              </Pressable>
            )}
          </Hoverable>
          {/* )} */}
          <Hoverable>
            {({ hovered }) => (
              <Pressable
                // onPress={()=>setHandleCheckBox?.(!showCheckbox)}
                onPress={() => {
                  setHandleCheckBox?.(true);
                  popupRef.current?.close(); // Close the popup on click
                }}
                style={{
                  backgroundColor:
                    hovered
                      ? '#e8f4fb'
                      : 'transparent',
                  borderColor:
                    hovered
                      ? '#78c4ef'
                      : 'transparent',
                }}>
                <View style={[styles.listItem]}>
                  {/* <CustomSvg
                    svg={SVGS.UploadIcon}
                    height={16}
                    width={16}
                    colors={{ fill: theme.text.primary }}
                  /> */}
                  <CustomSvg
                    svg={Z_SVGS.PencilLarge}
                    colors={{
                      fill: hovered ? '#33A7E8' : theme.text.primary,
                    }}
                    height={22}
                    width={22}
                  />
                  <Text
                    style={[
                      styles.listText,
                      {
                        color:
                          hovered
                            ? '#33A7E8'
                            : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    Assign Tags
                  </Text>
                </View>
              </Pressable>
            )}
          </Hoverable>

          {isPharmConnect && userType === 'distributor' && (
            <Pressable onPress={goToRecommendedProducts} style={[]}>
              <View style={[styles.listItem]}>
                <CustomSvg
                  svg={SVGS.SearchLarge}
                  colors={{ fill: theme.text.primary }}
                />
                <Text
                  style={[
                    styles.listText,
                    {
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  Recommended Orders
                </Text>
              </View>
            </Pressable>
          )}
        </View>
      }
    />
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';
import { Z_SVGS } from '@zonofi/seller-design-system';

const styles = EStyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
});

export default CreateOrderDropdown;
