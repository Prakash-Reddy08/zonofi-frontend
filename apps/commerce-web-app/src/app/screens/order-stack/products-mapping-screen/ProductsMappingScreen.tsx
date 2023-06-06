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
import { CustomHeader } from '@zonofi/commerce-design-system';
import { SearchModal } from '@zonofi/commerce-sales-settings-stack';

const data = [
  {
    coNo: 'one',
    skuCode: 'one',
    productTitle: 'one',
    pts: 'one',
    currentStock: 'one',
    orderedQty: 'one',
    moq: 'one',
    status: 'Find a Product',
  },
  {
    coNo: 'two',
    skuCode: 'two',
    productTitle: 'two',
    pts: 'two',
    currentStock: 'two',
    orderedQty: 'two',
    moq: 'two',
    status: 'Mapped',
  },
];

export interface Data {
  coNo: string;
  skuCode: string;
  productTitle: string;
  pts: string;
  currentStock: string;
  orderedQty: string;
  moq: string;
  status: string;
}

export const ProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const [mapping, setMapping] = useState(true);
  const [mappingErrorMsg, setMappingErrorMsg] = useState(
    '6 items did not match'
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

  const renderSearchBarModal = () => {
    return (
      <SearchModal
        openModal={false}
        onClose={() => {}}
        multiSelect={false}
        variant="product"
        onSubmit={() => {}}
      />
    );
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

  const renderCellData = (value, type) => {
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
          };
        } else if (value === 'Find a Product') {
          return {
            color: theme.status.accent,
            cursor: 'pointer',
            textDecoration: 'underline',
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
    if (type === 'status') {
      return (
        <div style={styles.tableCellContainer}>
          <TouchableOpacity onPress={()=>renderSearchBarModal()}>
            <Text style={[{}, setStyle()]}>{value}</Text>
          </TouchableOpacity>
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
      id: 'coNo',
      Header: () => tableHeader('CO No.'),
      accessor: (data: Data) => {
        return renderCellData(data.coNo, 'coNo');
      },
    },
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
      id: 'status',
      Header: () => tableHeader(''),
      accessor: (data: Data) => {
        return renderCellData(data.status, 'status');
      },
    },
  ];

  const mappingInProgress = () => {
    return (
      <Text
        style={[
          textStyle,
          styles.mappingProgress,
          {
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        Mapping Products ...
      </Text>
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
          <Text
            style={[
              textStyle,
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: theme.status.success,
              },
            ]}
          >
            Upload Order
          </Text>
          <View
            style={[
              styles.headerProgressLine,
              { borderColor: theme.text.primary },
            ]}
          ></View>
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
                <Text style={[{ color: theme.status.danger }]}>
                  {mappingErrorMsg}
                </Text>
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
    width: '10%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerProgress: {
    flexDirection: 'row',
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerProgressLine: {
    width: '8%',
    border: '1px solid black',
    marginHorizontal: '2%',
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
    fontSize: 30,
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
  },
});
