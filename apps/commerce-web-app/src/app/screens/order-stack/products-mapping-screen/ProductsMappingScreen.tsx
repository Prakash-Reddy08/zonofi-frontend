import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  ReactTable,
  Button,
  colors,
} from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import {
  CustomHeader,
  CustomSearchBar,
  SearchBarPopUp,
} from '@zonofi/commerce-design-system';
import { SearchModal } from '@zonofi/commerce-sales-settings-stack';

const data = [
  {
    skuCode: 'one',
    productTitle: 'one',
    dtProductTitle: 'one',
    pts: 'one',
    currentStock: 'one',
    orderedQty: 'one',
    moq: 'one',
    offer_free: '-',
    status: 'Find Product',
  },
  {
    skuCode: 'two',
    productTitle: 'two',
    dtProductTitle: 'two',
    pts: 'two',
    currentStock: 'two',
    orderedQty: 'two',
    moq: 'two',
    offer_free: '1',
    status: 'Mapped',
  },
  {
    skuCode: 'three',
    productTitle: 'three',
    dtProductTitle: 'three',
    pts: 'three',
    currentStock: 'three',
    orderedQty: 'three',
    moq: 'three',
    offer_free: '-',
    status: 'Find Product',
  },
];

export interface Data {
  skuCode: string;
  productTitle: string;
  dtProductTitle: string;
  pts: string;
  currentStock: string;
  orderedQty: string;
  moq: string;
  offer_free: string;
  status: string;
}

export const ProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const [search, setSearch] = useState(false);
  const [activeRowId, setActiveRowId] = useState(null);
  const [mapping, setMapping] = useState(true);
  const [mappingErrorMsg, setMappingErrorMsg] = useState(
    '6 products could not be matched from the uploaded file. Please find these products and manually map them.'
  );
  useEffect(() => {
    setTimeout(() => setMapping(false), 3000);
  }, []);

  const getWidth = (headerText: string) => {
    switch (headerText) {
      case 'PTS' || 'Current Stock' || 'Ordered Qty' || 'MOQ':
        return '20%';
      default:
        return '100%';
    }
  };

  const tableHeader = (headerText: string) => {
    return (
      <div style={styles.tableHeaderContainer}>
        <Text
          style={[
            styles.tableHeader,
            {
              color: colors.manatee.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {headerText}
        </Text>
      </div>
    );
  };

  const renderCellData = (value, type, index = 0) => {
    const setStyle = () => {
      if (type === 'skuCode') {
        return {
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: theme.table.underline,
          textDecoration: 'underline',
        };
      } else if (type === 'status') {
        if (value === 'Mapped') {
          return {
            color: theme.status.success,
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else if (value === 'Find Product') {
          return {
            color: colors.steelBlue.color,
            cursor: 'pointer',
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else {
          return {};
        }
      } else {
        return {
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
        };
      }
    };
    if (type === 'status' && value === 'Find Product') {
      return (
        <div style={styles.tableCellContainer}>
          <Text onPress={() => setActiveRowId(index)} style={[setStyle()]}>
            {value}
          </Text>
          <Icon
            type="font-awesome5"
            name="arrow-circle-right"
            size={14}
            style={[styles.findProductIcon, { color: colors.steelBlue.color }]}
            onPress={() => setActiveRowId(index)}
          />
          {activeRowId == index && (
            <View
              style={[
                styles.searchProductCard,
                { backgroundColor: theme.dropDown.background },
              ]}
            >
              <View style={styles.searchProductCardHeader}>
                <SearchBarPopUp
                  onClickCancel={() => setActiveRowId(null)}
                  renderSearchCard={(item, search)=>{return<View></View>}}
                />
              </View>
            </View>
          )}
        </div>
      );
    } else {
      return (
        <div style={styles.tableCellContainer}>
          <Text style={[{}, setStyle()]}>{value}</Text>
        </div>
      );
    }
  };

  const columns = [
    {
      id: 'skuCode',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: Data) => {
        return renderCellData(data.skuCode, 'skuCode');
      },
    },
    {
      id: 'productTitle',
      Header: () => tableHeader('Product Title'),
      accessor: (data: Data) => {
        return renderCellData(data.productTitle, 'productTitle');
      },
    },
    {
      id: 'dtProductTitle',
      Header: () => tableHeader('DT Product Title'),
      accessor: (data: Data) => {
        return renderCellData(data.dtProductTitle, 'dtProductTitle');
      },
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: Data) => {
        return renderCellData(data.pts, 'pts');
      },
    },
    {
      id: 'currentStock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: Data) => {
        return renderCellData(data.currentStock, 'currentStock');
      },
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: Data) => {
        return renderCellData(data.orderedQty, 'orderedQty');
      },
    },
    {
      id: 'moq',
      Header: () => tableHeader('MOQ'),
      accessor: (data: Data) => {
        return renderCellData(data.moq, 'moq');
      },
    },
    {
      id: 'offer_free',
      Header: () => tableHeader('Offer / Free'),
      accessor: (data: Data) => {
        return renderCellData(data.offer_free, 'offer_free');
      },
    },
    {
      id: 'status',
      Header: () => tableHeader(''),
      accessor: (data: Data, index: number) => {
        return renderCellData(data.status, 'status', index);
      },
    },
  ];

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
  const renderTable = () => {
    return (
      <>
        <View style={[styles.filters]}>
          <View>All, Unmapped</View>
          <View>
            <CustomHeader
              heading={''}
              includeFilter={true}
              // includePagination={true}
              includeSearch={true}
              startRecord={1}
              endRecord={5}
              totalRecords={0}
              // setPageNo={setPageNo}
              pageNo={1}
              lastPage={1}
              // listInputItemOptions={[
              //   ListInputItemOptions.divisions,
              //   ListInputItemOptions.groups,
              //   ListInputItemOptions.customerStatus,
              //   ListInputItemOptions.onboardingStatus,
              // ]}
              // stringInputItemOptions={[
              //   StringInputItemOptions.customerCode,
              //   StringInputItemOptions.mobileNumber,
              // ]}
              // onSelect={onSelectPage}
              searchText={'hello'}
              // setSearchText={setSearchText}
              // handleKeyEnter={handleKeyEnter}
              // handleSearch={setSearch}
              // data={customerSearchListRes?.data?.customers ?? []}
              // pageDetails={pageSize}
              // sales={editIcon}
              // renderSearchCard={renderSearchCard}
            />
          </View>
        </View>
        <View style={[styles.table]}>
          <ReactTable
            data={data ?? []}
            columns={columns}
            bordered={true}
            tableStyle={{ width: '100%' }}
            headerStyle={{ padding: 0 }}
            bodyStyle={{ padding: 0, margin: 0 }}
            padding={0}
            isCustomer={false}
            navigation={() => {}}
            rowBorder={true}
          />
        </View>
        <View style={[styles.buttons]}>
          <TouchableOpacity style={[styles.ticketButton]}>
            <Text
              style={[
                styles.ticketButtonText,
                { fontFamily: theme.fontConfig.semiBold.fontFamily },
              ]}
            >
              Create Ticket for Unmapped Products
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={'Add to Cart'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: colors.white.color,
              },
            ]}
            outerStyle={styles.addToCartOuterStyle}
          />
        </View>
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
            {mapping ? mappingInProgress() : renderTable()}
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
    padding: '5%',
    textAlign: 'left',
    position: 'relative',
  },
  searchProductCard: {
    zIndex: 999,
    position: 'absolute',
    top: '100%',
    right: 0,
    width: '500%',
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    flexDirection: 'row',
    // paddingHorizontal: '6%',
    // paddingVertical: '5%',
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
  findProductIcon: {
    marginLeft: 6,
  },
  errorMsgWarningIcon: {
    marginRight: 5,
  },
});
