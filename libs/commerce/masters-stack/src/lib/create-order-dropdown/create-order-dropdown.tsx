import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getNavigateFunctions,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSvg,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';

export interface CreateOrderDropdownProps {
  uploadOrderFilePath: string;
  searchAndOrderPath: string;
  isCfa?: boolean;
}

export const CreateOrderDropdown: React.FC<CreateOrderDropdownProps> = ({
  uploadOrderFilePath,
  searchAndOrderPath,
  isCfa = false,
}) => {
  const location = useLocation();
  const themeContext = useContext(ThemeContext);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;
  const { theme } = themeContext;
  const navigate = useNavigate();
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const goToUploadOrder = () => {
    dispatch(updateHeaderVisible(false));
    // if (!isCfa) {
    //   selectedPrincipalName &&
    //     navigate(
    //       PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
    //         uploadOrderFilePath
    //     );
    // } else {
    //   navigate(uploadOrderFilePath, {
    //     state: { parentPath: location.pathname },
    //   });
    // }
    navigateFunctions.navigateToUploadOrderFromCreateOrderDropdown();
  };
  const goToProductsPage = () => {
    // if (!isCfa) {
    //   selectedPrincipalName &&
    //     navigate(
    //       PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
    //         searchAndOrderPath,
    //       { state: { parentPath: location.pathname } }
    //     );
    // } else {
    //   navigate(searchAndOrderPath, {
    //     state: { parentPath: location.pathname },
    //   });
    // }
    dispatch(updateHeaderVisible(false));
    navigateFunctions.navigateToManualOrderFromCreateOrderDropdown();
  };
  const [headerOpened, setHeaderOpened] = useState(false);
  return (
    <CustomPopUp
      icon={
        <>
          Create Order&nbsp;&nbsp;
          <CustomSvg
            svg={SVGS.DropDown}
            colors={{
              fill: isCfa ? colors.white.color : colors.steelBlue.color,
            }}
          />
        </>
      }
      iconStyles={{
        padding: 10,
        marginHorizontal: 2,
        marginVertical: 4,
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
          <Pressable onPress={goToUploadOrder} style={[]}>
            <View style={[styles.listItem]}>
              <CustomSvg
                svg={SVGS.UploadIcon}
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
                Upload File
              </Text>
            </View>
          </Pressable>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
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
