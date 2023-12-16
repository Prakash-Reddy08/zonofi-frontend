import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  ALL_ROUTES_VARIABLES,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  colors,
} from '@zonofi/shared';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  UploadReturnFileResponse,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSelectedCategory,
  getSelectedCfa,
  getSelectedHeadDivision,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  BatchNumberLookupList,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';
import { useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import _ from 'lodash';

export interface BatchNumberLookupScreenProps {
  mappingProducts: boolean;
  goBack: () => void;
  uploadFileResponse: UploadReturnFileResponse;
}

export const BatchNumberLookupScreen: React.FC<
  BatchNumberLookupScreenProps
> = ({ mappingProducts, uploadFileResponse, goBack }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const batchNumberLookupConfig = useAppSelector(
    getConfigByTableKey('batchNumberLookupConfig')
  );

  const [unMappedCount, setUnMappedCount] = useState(0);
  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal?.spaceName;
  const [productDetailsDrawerOpen, setProductDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const cfaView = useGetLoggedInUserType() === 'cfa';
  const distributorView = useGetLoggedInUserType() === 'distributor';
  const selectedCategory = useAppSelector(getSelectedCategory)

  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedHeaderDivision = useAppSelector(getSelectedHeadDivision);

  const onOpenDrawer = (id: number) => {
    setProductDetailsDrawerOpen(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setProductDetailsDrawerOpen(false);
    setSelectedId(0);
  };

  const handleNavigate = (id: number, customerId?: string) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        )
      );
    }
    // else if (loggedInUserType === 'principal') {
    //   navigate(
    //     `${PRINCIPAL_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
    //       id
    //     )}?customerId=${customerId}`,
    //     {
    //       state: { selectedTab, pageNo },
    //     }
    //   );
    // }
    else {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
          id
        )}?customerId=${customerId}`
      );
    }
  };
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <View
        style={[
          styles.contentContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <View style={styles.contentMain}>
          <View style={styles.contentSectionOne}>
            <Text
              style={[
                textStyle,
                styles.title,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {Strings.BATCH_NUMBER_LOOKUP}
            </Text>
            <Text
              style={[
                textStyle,
                {
                  fontFamily: theme.fontConfig.light.fontFamily,
                },
              ]}
            >
              {mappingProducts ? (
                Strings.BATCH_NUMBER_LOOKUP_DESC
              ) : (
                <View>
                  {distributorView ? (
                    <Text
                      style={{
                        ...theme.fontConfig.regular,
                        color: colors.gray.primary,
                        marginBottom: 3,
                      }}
                    >
                      Return to{' '}
                      {
                        <Text
                          style={{
                            ...theme.fontConfig.medium,
                            color: theme.text.primary,
                          }}
                        >
                          {selectedCfa?.name}
                        </Text>
                      }{' '}
                      and returns related to Header Division{' '}
                      {
                        <Text
                          style={{
                            ...theme.fontConfig.medium,
                            color: theme.text.primary,
                          }}
                        >
                          {selectedHeaderDivision?.name}
                        </Text>
                      }
                      , {!_.isEmpty(selectedCategory?.id) ? 'Category: ' : ''}
                      {
                      <Text
                      style={{
                        ...theme.fontConfig.medium,
                        color: theme.text.primary,
                      }}
                    >
                      {selectedCategory?.name}
                    </Text>
                    }.
                    </Text>
                   
                  ) : null}
                  {unMappedCount > 0 ? (
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <Icon
                        type="antdesign"
                        name="warning"
                        size={10}
                        style={[
                          styles.errorMsgWarningIcon,
                          { color: theme.status.danger },
                        ]}
                      />
                      <Text style={[{ color: theme.status.danger }]}>
                        {unMappedCount +
                          ' batch id(s) could not be looked from the uploaded file. Please find batch and manually map them.'}
                      </Text>
                    </View>
                  ) : null}
                </View>
              )}
            </Text>
          </View>
          <View style={styles.contentSectionTwo}>
            {mappingProducts ? (
              <>
                <Icon
                  type="ionicon"
                  name="sync-circle-outline"
                  size={36}
                  style={styles.mappingIcon}
                />
                <Text
                  style={[
                    textStyle,
                    styles.mappingProgress,
                    {
                      fontFamily: theme.fontConfig.italic.fontFamily,
                    },
                  ]}
                >
                  Looking for batch numbers ...
                </Text>
              </>
            ) : (
              <BatchNumberLookupList
                uploadFileResponse={uploadFileResponse}
                goBack={goBack}
                unMappedCount={unMappedCount}
                setUnMappedCount={setUnMappedCount}
                columnConfig={batchNumberLookupConfig}
                handleNavigate={handleNavigate}
                onOpenDrawer={onOpenDrawer}
              />
            )}
          </View>
        </View>
      </View>
      <ProductDetailsDrawer
        open={productDetailsDrawerOpen}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
        showAddToCart={false}
      />
    </LinearGradient>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  contentContainer: {
    margin: 10,
    marginTop: 0,
    paddingHorizontal: '2%',
    paddingVertical: '2%',
    borderRadius: 6,
    flex: 1,
    textAlign: 'center',
  },
  contentMain: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
  },
  contentSectionOne: {
    minHeight: 90,
  },
  title: {
    fontWeight: '800',
    fontSize: 30,
    marginBottom: 8,
  },
  contentSectionTwo: {
    flex: 1,
    justifyContent: 'center',
  },
  mappingProgress: {
    marginBottom: '1%',
  },
  filters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '1%',
    height: '8%',
    alignItems: 'center',
  },
  table: {
    flex: 1,
    marginBottom: '1%',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  ticketButton: {
    width: '25%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
  },
  ticketButtonText: {
    color: '#5281B0',
  },
  addToCartOuterStyle: {
    width: '25%',
    marginLeft: '1%',
  },
  tableHeaderContainer: {
    padding: '5%',
    textAlign: 'left',
  },
  tableHeader: {
    fontSize: 14,
  },
  tableCellContainer: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'left',
    position: 'relative',
  },
  searchProductCard: {
    zIndex: 999,
    position: 'absolute',
    top: '100%',
    right: 2,
    width: '40%',
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchProductCardHeader: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  searchCardContent: {},
  mappingIcon: {
    color: '#BFC0C2',
  },
  errorMsgWarningIcon: {
    marginRight: 5,
  },
});
