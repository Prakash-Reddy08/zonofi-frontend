import React, { useContext, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, Strings, colors, TogglePopUp } from '@zonofi/shared';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ProductMappingList } from '@zonofi/commerce-masters-stack';
import { UploadOrderFileResponse } from '@zonofi/seller-rtk-store';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import EStyleSheet from 'react-native-extended-stylesheet';
export interface ProductsMappingScreenProps {
  mappingProducts: boolean;
  goBack: () => void;
  data: UploadOrderFileResponse[];
}
//TODO: NEED to revamp
export const ProductsMappingScreen: React.FC<ProductsMappingScreenProps> = ({
  mappingProducts,
  data,
  goBack,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };

  const [unMappedCount, setUnMappedCount] = useState(0);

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
              {Strings.PRODUCTS_MAPPING}
            </Text>
            <Text
              style={[
                textStyle,
                {
                  fontFamily: theme.fontConfig.light.fontFamily,
                  marginBottom: 20,
                },
              ]}
            >
              {mappingProducts ? (
                Strings.PRODUCTS_MAPPING_DESC
              ) : unMappedCount > 0 ? (
                <Alert
                  severity="warning"
                  color="error"
                  icon={
                    <Icon
                      type="antdesign"
                      name="warning"
                      size={22}
                      style={[
                        styles.errorMsgWarningIcon,
                        {
                          color: theme.status.danger,
                          paddingLeft: 3,
                          paddingTop: 3,
                          marginRight: 0,
                        },
                      ]}
                    />
                  }
                  style={{
                    borderLeft: `6px solid ${theme.status.danger}`,
                    paddingTop: 3,
                    paddingBottom: 3,
                    paddingLeft: 12,
                    textAlign: 'left',
                  }}
                >
                  <AlertTitle
                    style={{
                      textAlign: 'left',
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      color: theme.status.danger,
                      fontSize: 14,
                      marginBottom: 0,
                    }}
                  >
                    {unMappedCount + ' products could not be mapped.'}
                  </AlertTitle>
                  <Text
                    style={{
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.status.danger,
                      fontSize: 14,
                      margin: 0,
                      padding: 0,
                      marginBottom: 10,
                    }}
                  >
                    Mapping these products may take some time. You can either
                    manually map them or proceed to your cart with the unmapped
                    items, and we'll notify you once they're mapped.
                  </Text>
                </Alert>
              ) : null}
            </Text>
          </View>
          <View style={styles.contentSectionTwo}>
            {mappingProducts ? (
              <>
               <ActivityIndicator color={colors.grey.color} size={40}/>
                <Text
                  style={[
                    textStyle,
                    styles.mappingProgress,
                    {
                      fontFamily: theme.fontConfig.italic.fontFamily,
                    },
                  ]}
                >
                  Mapping Products ...
                </Text>
              </>
            ) : (
              <ProductMappingList
                data={data}
                goBack={goBack}
                unMappedCount={unMappedCount}
                setUnMappedCount={setUnMappedCount}
              />
            )}
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  contentContainer: {
    margin: 10,
    marginTop: 0,
    paddingHorizontal: '2%',
    paddingVertical: '2%',
    borderRadius: 6,
    flex: 1,
    textAlign: 'center',
    minHeight: '88vh'
  },
  contentMain: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    minHeight: '80vh'
  },
  contentSectionOne: {
    minHeight: 90,
  },
  title: {
    fontWeight: '800',
    fontSize: 30,
    marginBottom: 10,
  },
  contentSectionTwo: {
    flex: 1,
    justifyContent: 'center',
  },
  mappingProgress: {
    marginBottom: '1%',
    marginTop: 10,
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
