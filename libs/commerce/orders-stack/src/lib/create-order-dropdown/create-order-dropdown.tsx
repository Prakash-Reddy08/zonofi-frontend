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
import React, { useContext, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useNavigate } from 'react-router-dom';

export interface CreateOrderDropdownProps {
  isCfa?: boolean;
}

export const CreateOrderDropdown: React.FC<CreateOrderDropdownProps> = ({
  isCfa = false,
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

  const [headerOpened, setHeaderOpened] = useState(false);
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
          <View
            style={{
              backgroundColor: '#E8F4FA',
              borderWidth: 2,
              borderColor: '#2C9AD9',
              borderRadius: 4,
              borderStyle: 'solid',
              padding: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: '#2C9AD9',
                fontSize: 15,
                fontFamily: theme.fontConfig.bold.fontFamily,
                fontWeight: theme.fontConfig.semiBold.fontWeight,
              }}
            >
              Create Order&nbsp;&nbsp;
            </Text>
            <CustomSvg
              svg={SVGS.SmallDropdown}
              width={10}
              height={8}
              colors={{
                fill: '#2C9AD9',
              }}
            />
          </View>
        )
      }
      iconStyles={{
        paddingHorizontal: 10,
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
      onOpen={() => setHeaderOpened(true)}
      onClose={() => setHeaderOpened(false)}
      position={['bottom left', 'bottom right']}
      content={
        <View
          style={{
            backgroundColor: theme.dropDown.background,
            borderWidth: 1,
            borderColor: colors.chineseWhite.primary,
            borderRadius: 6,
            borderStyle: 'solid',
          }}
        >
          <Pressable onPress={goToProductsPage} style={[]}>
            <View style={[styles.listItem]}>
              <CustomSvg
                svg={SVGS.SearchLarge}
                height={16}
                width={16}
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
                Search and Add Products
              </Text>
            </View>
          </Pressable>
          {/* {isPharmConnect && ( */}
          <Hoverable>
            {({ hovered }) => (
              <Pressable
                onPress={goToUploadOrder}
                style={{
                  backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                  borderColor: hovered ? '#78c4ef' : 'transparent',
                }}
              >
                <View style={[styles.listItem]}>
                  <CustomSvg
                    svg={SVGS.UploadIcon}
                    colors={{
                      fill: hovered ? '#33A7E8' : theme.text.primary,
                    }}
                    height={20}
                    width={20}
                  />
                  <Text
                    style={[
                      styles.listText,
                      {
                        color: hovered ? '#33A7E8' : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    Bulk Upload
                  </Text>
                </View>
              </Pressable>
            )}
          </Hoverable>
          {/* )} */}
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
import { Hoverable } from 'react-native-web-hover';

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
