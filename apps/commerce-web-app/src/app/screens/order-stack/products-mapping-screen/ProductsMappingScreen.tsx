import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  ReactTable,
  Button,
  colors,
  Modal,
} from '@zonofi/shared';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import {
  CustomHeader,
  SVGS,
  SearchBarPopUp,
} from '@zonofi/commerce-design-system';
import { data } from './dummyData';

const statusValues = {
  MAPPED: 'Mapped',
  FIND_PRODUCT: 'Find Product',
  PRODUCT_NOT_FOUND: 'Product not found',
  CFA_NOT_FOUND: 'CFA not found',
  PRODUCT_LOCKED: 'Product locked',
  DIVISION_NOT_LINKED: 'Division is not linked',
};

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
  const [modal, setModal] = useState(false);
  const [ticketModal, setTicketModal] = useState(false);
  const [proceedToCartWarningModal, setProceedToCartWarningModal] =
    useState(false);
  const [activeRowId, setActiveRowId] = useState(null);
  const [mapping, setMapping] = useState(true);
  const [mappingErrorMsg, setMappingErrorMsg] = useState(
    '6 products could not be matched from the uploaded file. Please find these products and manually map them.'
  );
  useEffect(() => {
    setTimeout(() => setMapping(false), 3000);
  }, []);

  const renderTicketModal = () => {
    return (
      <View>
        <View style={styles.ticketModalContentSectionOne}>
          <View style={styles.ticketModalIconContainer}>
            <Image
              source={{ uri: SVGS.Ticket }}
              style={{
                height: 100,
                width: 100,
              }}
            />
          </View>
          <View style={[styles.ticketModalTitleContainer]}>
            <Text
              style={[
                styles.ticketModalTitle,
                { fontFamily: theme.fontConfig.semiBold.fontFamily, color: theme.text.primary },
              ]}
            >
              Ticket Created!
            </Text>
          </View>
          <View style={[styles.ticketModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.ticketModalDescription,
                { fontFamily: theme.fontConfig.regular.fontFamily, color: theme.text.primary },
              ]}
            >
              We have created a ticket for{' '}
              <Text
                style={[
                  styles.ticketUnmappedNumber,
                  { fontFamily: theme.fontConfig.semiBold.fontFamily, color: theme.text.primary },
                ]}
              >
                6 Uunmapped Products
              </Text>{' '}
              for Ojaswini Kurubar. We will be in touch within 48 hours to
              resolve this.
            </Text>
            <Text
              style={[
                styles.ticketModalDescription,
                { fontFamily: theme.fontConfig.regular.fontFamily, color: theme.text.primary },
              ]}
            >
              Ticket Id:{' '}
              <Text
                style={[
                  styles.ticketId,
                  {
                    color: theme.table.underline,
                  },
                ]}
              >
                #34859762
              </Text>
            </Text>
          </View>
        </View>
        <View style={styles.ticketModalButtonContainer}>
          <Button
            variant={'gradient'}
            text={'Proceed to Cart with Mapped Products'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.ticketModalButton },
            ]}
            // outerStyle={styles.addToCartOuterStyle}
          />
        </View>
      </View>
    );
  };
  const renderAddToCartModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            <Image
              source={{ uri: SVGS.WarningSymbol }}
              style={{
                height: 100,
                width: 100,
              }}
            />
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                { fontFamily: theme.fontConfig.semiBold.fontFamily, color: theme.text.primary },
              ]}
            >
              Warning!
            </Text>
          </View>
          <View style={[styles.warningModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.warningModalDescription,
                { fontFamily: theme.fontConfig.regular.fontFamily, color: theme.text.primary },
              ]}
            >
              6 products are unmapped. Do you still want to proceed to cart?
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={() => {
              setProceedToCartWarningModal(!proceedToCartWarningModal);
            }}
          >
            <Text
              style={[
                styles.ticketButtonText,
                { fontFamily: theme.fontConfig.semiBold.fontFamily, color: theme.text.primary },
              ]}
            >
              Map Products
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={'Proceed to Cart'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.warningModalButton },
            ]}
            outerStyle={styles.warningModalButtonOuterStyle}
          />
        </View>
      </View>
    );
  };

  const submitSearch = (searchedText) => {
    console.log(searchedText);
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
    const setTextStyle = () => {
      if (type === 'skuCode') {
        return {
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: theme.table.underline,
          textDecoration: 'underline',
        };
      } else if (type === 'status') {
        if (value === statusValues.MAPPED) {
          return {
            color: theme.status.success,
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else if (value === statusValues.FIND_PRODUCT) {
          return {
            color: colors.steelBlue.color,
            cursor: 'pointer',
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else if (
          value == statusValues.PRODUCT_NOT_FOUND ||
          value == statusValues.PRODUCT_LOCKED ||
          value == statusValues.DIVISION_NOT_LINKED ||
          value == statusValues.CFA_NOT_FOUND
        ) {
          return {
            color: 'red',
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
    if (type === 'status') {
      if (value === statusValues.FIND_PRODUCT) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text
              onPress={() => setActiveRowId(index)}
              style={[setTextStyle()]}
            >
              {value}
            </Text>
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={14}
              style={[
                styles.findProductIcon,
                { color: colors.steelBlue.color },
              ]}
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
                    onSearchSubmit={(value) => submitSearch(value)}
                    handleKeyEnter={(value) => submitSearch(value)}
                    onClickCancel={() => setActiveRowId(null)}
                    renderSearchCard={(item, search) => {
                      return <View></View>;
                    }}
                  />
                </View>
              </View>
            )}
          </div>
        );
      }
      if (value == statusValues.MAPPED) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={14}
              style={styles.mappedIcon}
            />
          </div>
        );
      }
      if (value == statusValues.CFA_NOT_FOUND) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="feather"
              name="user-x"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      if (value == statusValues.PRODUCT_NOT_FOUND) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="material-community"
              name="file-cancel-outline"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      if (value == statusValues.PRODUCT_LOCKED) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="material-community"
              name="file-lock-outline"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      if (value == statusValues.DIVISION_NOT_LINKED) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="font-awesome"
              name="unlink"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      return (
        <div style={styles.tableCellContainerStatus}>
          <Text style={[{}, setTextStyle()]}>{value}</Text>
        </div>
      );
    }
    if (type == 'offer_free') {
      return (
        <div style={styles.tableCellContainerOffer}>
          <Text style={[{}, setTextStyle()]}>{value}</Text>
        </div>
      );
    } else {
      return (
        <div style={styles.tableCellContainer}>
          <Text style={[{}, setTextStyle()]}>{value}</Text>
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
      maxWidth: '100%',
    },
    {
      id: 'productTitle',
      Header: () => tableHeader('Product Title'),
      accessor: (data: Data) => {
        return renderCellData(data.productTitle, 'productTitle');
      },
      maxWidth: '100%',
    },
    {
      id: 'dtProductTitle',
      Header: () => tableHeader('DT Product Title'),
      accessor: (data: Data) => {
        return renderCellData(data.dtProductTitle, 'dtProductTitle');
      },
      maxWidth: '100%',
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: Data) => {
        return renderCellData(data.pts, 'pts');
      },
      maxWidth: '100%',
    },
    {
      id: 'currentStock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: Data) => {
        return renderCellData(data.currentStock, 'currentStock');
      },
      maxWidth: '10%',
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: Data) => {
        return renderCellData(data.orderedQty, 'orderedQty');
      },
      maxWidth: '8%',
    },
    {
      id: 'moq',
      Header: () => tableHeader('MOQ'),
      accessor: (data: Data) => {
        return renderCellData(data.moq, 'moq');
      },
      maxWidth: '5%',
    },
    {
      id: 'offer_free',
      Header: () => tableHeader('Offer / Free'),
      accessor: (data: Data) => {
        return renderCellData(data.offer_free, 'offer_free');
      },
      maxWidth: '8%',
    },
    {
      id: 'status',
      Header: () => tableHeader(''),
      accessor: (data: Data, index: number) => {
        return renderCellData(data.status, 'status', index);
      },
      maxWidth: '100%',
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
          <Text>All, Unmapped</Text>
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
            headerStyle={{
              padding: 0,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            headerRowStyle={{
              justifyContent: 'center',
              alignItems: 'center',
            }}
            bodyStyle={{ padding: 0, margin: 0 }}
            padding={0}
            isCustomer={false}
            navigation={() => {}}
            rowBorder={true}
          />
        </View>
        <Modal
          open={ticketModal || proceedToCartWarningModal}
          onClickClose={() =>
            ticketModal
              ? setTicketModal(!ticketModal)
              : setProceedToCartWarningModal(!proceedToCartWarningModal)
          }
          modalContent={
            ticketModal ? renderTicketModal() : renderAddToCartModal()
          }
          customModalStyle={{
            width: '30%',
            padding: '2%',
          }}
          customModalCloseButtonStyle={{
            color: '#9295A5',
          }}
        />
        <View style={[styles.buttons]}>
          <TouchableOpacity
            style={[styles.ticketButton]}
            onPress={() => setTicketModal(!ticketModal)}
          >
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
            onPress={() =>
              setProceedToCartWarningModal(!proceedToCartWarningModal)
            }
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
  errorMsgWarningIcon: {
    marginRight: 5,
  },
  tableCellContainerStatus: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'right',
  },
  tableCellContainerOffer: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'center',
  },
  findProductIcon: {
    marginLeft: 6,
  },
  mappedIcon: {
    color: '#6BBE4D',
    marginLeft: 6,
  },
  cfaIcon: {
    color: 'red',
    marginLeft: 6,
  },
  ticketModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  ticketModalIconContainer: {
    marginVertical: '5%',
  },
  ticketModalTitleContainer: {
    marginVertical: '3%',
  },
  ticketModalTitle: {
    fontSize: 26,
  },
  ticketModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  ticketModalDescription: {
    fontSize: 15,
    marginVertical: '3%',
  },
  ticketModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    padding: '2%',
  },
  ticketModalButton: {
    fontSize: 15,
  },
  ticketUnmappedNumber: {},
  ticketId: {
    textDecorationLine: 'underline',
  },
  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '45%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '45%',
  },
});
