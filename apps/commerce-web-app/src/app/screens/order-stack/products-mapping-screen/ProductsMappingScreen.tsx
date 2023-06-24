import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, Strings } from '@zonofi/shared';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ProductMappingList } from '@zonofi/commerce-masters-stack';

export interface ProductsMappingScreenProps {
  mappingProducts: boolean;
  data: any;
  goBack: () => void;
}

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
  const [mappingErrorMsg, setMappingErrorMsg] = useState('');
  const [unmappedCount, setUnmappedCount] = useState(0);
  const [poFileId, setPoFileId] = useState('');
  const [localUploadFileResponse, setLocalUploadFileResponse] = useState([]);

  useEffect(()=> {
    setLocalUploadFileResponse(data);
  }, [data])

  useEffect(() => {
    let tempCount = 0;
    data?.forEach((e) => {
      if (!e.isMapped) {
        tempCount += 1;
      }
    });
    setUnmappedCount(tempCount);
    if (tempCount > 0) {
      setMappingErrorMsg(
        tempCount +
          ' products could not be matched from the uploaded file. Please find these products and manually map them.'
      );
    }
  }, [data]);

  // useEffect(() => {
  //   if (mappingProducts === false) {
  //     setPoFileId(data[0]?.poFileId);
  //   }
  // }, [mappingProducts]);

  console.log('mappingProducts: ', mappingProducts);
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
                },
              ]}
            >
              {mappingProducts ? (
                Strings.PRODUCTS_MAPPING_DESC
              ) : mappingErrorMsg !== '' ? (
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
                  Mapping Products ...
                </Text>
              </>
            ) : (
              <ProductMappingList
                data={localUploadFileResponse}
                unmappedCount={unmappedCount}
                goBack={goBack}
                poFileId={poFileId}
                setLocalUploadFileResponse={setLocalUploadFileResponse}
              />
            )}
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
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
    fontSize: 30,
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
  mappingIcon: {
    color: '#BFC0C2',
  },
  errorMsgWarningIcon: {
    marginRight: 5,
  },
});
