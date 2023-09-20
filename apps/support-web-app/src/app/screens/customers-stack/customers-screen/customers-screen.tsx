import React, { useContext, useState, useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext } from '@zonofi/shared';
import { View } from 'react-native';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import { ActivityIndicator } from 'react-native-paper';
import { PNGS, SVGS } from '@zonofi/commerce-design-system';
import { useLazyGetCustomerListQuery } from '@zonofi/seller-rtk-store';
import { CustomersData } from '@zonofi/commerce-masters-stack';

const Customers: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const [getCustomerList, response] = useLazyGetCustomerListQuery();
  const [isEmptyView, setIsEmptyView] = useState(false);

  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        height: '100%',
        margin: 10,
        marginTop: 8,
        borderRadius: 4,
      }}
    >
      <View style={{ height: '8%' }}>
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'break', 'pagination']}
          heading={{
            text: 'Customers',
          }}
          // pagination={{
          //   startRecord: startRecord,
          //   endRecord: endRecord,
          //   totalRecords: totalCount,
          //   setPageNo: setPageNo,
          //   pageNo: pageNo,
          //   lastPage: Math.ceil(totalCount / pageSize),
          //   pageSize: pageSize,
          //   setPageSize: onSelectPage,
          // }}
          // search={{
          //   handleKeyEnter: handleKeyEnter,
          //   renderSearchCard: renderSearchCard,
          //   searchData: customerSearchListRes?.data?.customers ?? [],
          //   showSearchCard: showSearchCard,
          //   isLoading: customerSearchListRes?.isLoading,
          //   placeholderText:
          //     'Search by Customer Name, Customer Code, Mobile Number',
          // }}
        />
      </View>
      <View style={{ height: '92%', zIndex: -1 }}>
        {response?.isFetching ? (
          <View style={{ flex: 1, height: '100vh' }}>
            <ActivityIndicator
              color={'#9295A5'}
              animating
              size={'large'}
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          </View>
        ) : (
          <View
            style={{
              display: 'flex',
              width: '100%',
              height: '100%',
            }}
          >
            {response?.data?.customers?.length === 0 && !isEmptyView ? (
              response?.isSuccess && (
                <EmptyView
                  image={PNGS.People}
                  header={'No customers added'}
                  subHeader={' '}
                  action={{ text: 'Add Customer', function: () => {} }}
                />
              )
            ) : isEmptyView ? (
              <EmptyView
                image={SVGS.NoSearchResults}
                header={'No Search Results Found.'}
                subHeader={' '}
              />
            ) : (
              //   <CustomersData
              //     customersList={listData}
              //     buildData={buildData}
              //     pageNo={pageNo}
              //     columns={columns}
              //     setSortBy={setSortBy}
              //     sortDirection={sortDirection}
              //     setSortDirection={setSortDirection}
              //     columnConfig={columnConfig}
              //     setColumnConfig={updateIsAdditional}
              //     navigate={navigate}
              //     isCfaOrdersToManualOrderFlow={isCfaOrdersToManualOrderFlow}
              //     isLedgerFlow={isLedgerFlow}
              //     isCfaReturnsToManualOrUploadReturnFlow={
              //       isCfaReturnsToManualOrUploadReturnFlow
              //     }
              //     setSelectedId={setSelectedId}
              //     setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
              //     setOpenSelectionModal={setOpenSelectionModal}
              //     setCreateReturnType={setCreateReturnType}
              //   />
              <></>
            )}
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

export const CustomersScreen = Customers;
