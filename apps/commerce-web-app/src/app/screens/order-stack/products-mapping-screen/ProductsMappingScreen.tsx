import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
} from '@zonofi/shared';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ProductMappingList } from '@zonofi/commerce-masters-stack';

export const ProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const [mapping, setMapping] = useState(true);
  const [mappingErrorMsg, setMappingErrorMsg] = useState(
    '6 products could not be matched from the uploaded file. Please find these products and manually map them.'
  );
  useEffect(() => {
    setTimeout(() => setMapping(false), 3000);
  }, []);

  const mappingInProgress = () => {
    return (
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
          Mapping Products ...
        </Text>
      </>
    );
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
          styles.headerContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <View style={styles.headerNavigation}>
          <Pressable onPress={null}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={textStyle.color}
              size={32}
              style={styles.backIconStyle}
            />
          </Pressable>
          <Text style={textStyle}>Create Order</Text>
        </View>
        <View style={styles.headerProgress}>
          <Icon
            type="antdesign"
            name="checkcircle"
            size={20}
            style={styles.uploadOrderIcon}
          />
          <Text
            style={[
              styles.uploadOrderText,
              {
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            Upload Order
          </Text>
          <View style={[styles.headerProgressLine]}></View>
          <Text
            style={[
              textStyle,
              { fontFamily: theme.fontConfig.medium.fontFamily },
            ]}
          >
            Products Mapping
          </Text>
        </View>
      </View>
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
                },
              ]}
            >
              {mapping ? (
                Strings.PRODUCTS_MAPPING_DESC
              ) : mappingErrorMsg ? (
                <>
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
                    {mappingErrorMsg}
                  </Text>
                </>
              ) : null}
            </Text>
          </View>
          <View style={styles.contentSectionTwo}>
            {/* {mapping ? mappingInProgress() : renderTable()} */}
            {mapping ? mappingInProgress() : <ProductMappingList />}
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    margin: 10,
    padding: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    width: '15%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerProgress: {
    flexDirection: 'row',
    width: '70%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerProgressLine: {
    width: '5%',
    border: '1px solid #6BBE4D',
    marginHorizontal: '1%',
  },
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
    // flex: 1,
    height: '10%',
  },
  title: {
    fontWeight: '800',
    fontSize: 25,
    marginBottom: '1%',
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
  uploadOrderText: {
    color: '#6BBE4D',
    fontWeight: '600',
  },
  uploadOrderIcon: {
    color: '#6BBE4D',
    marginRight: '5px',
  },
  mappingIcon: {
    color: '#BFC0C2',
  },
  errorMsgWarningIcon: {
    marginRight: 5,
  },
});
