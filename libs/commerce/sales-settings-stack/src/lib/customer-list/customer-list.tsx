import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  useRemoveCustomerFromCfaAndDivisionMutation,
  RemoveRequest,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import SearchModal from '../search-modal/search-modal';

/* eslint-disable-next-line */
export interface CustomerListProps {
  data: CustomerData[];
  isLoading: boolean;
  locationId?: string;
  variant: string;
  fetchCustomers?: () => void;
}
interface Division {
  id: string;
  name: string;
}

export interface CustomerData {
  id: string;
  customerName: string;
  customerCode: string;
  mobile: string;
  divisions?: Division[];
}

export const CustomerList: React.FC<CustomerListProps> = ({
  data,
  isLoading,
  locationId,
  variant,
  fetchCustomers,
}) => {
  const ref = useRef() as any;
  const [openModal, setOpenModal] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [removeCustomer, removeCustomerRes] =
    useRemoveCustomerFromCfaAndDivisionMutation();

  React.useEffect(() => {
    if (removeCustomerRes?.isSuccess) {
      fetchCustomers && fetchCustomers();
      setOpenModal(false);
    }
  }, [removeCustomerRes]);
  const backGrounds = [
    colors.pastelRed.color,
    colors.chineseGold.color,
    colors.middleBlue.color,
    colors.acidGreen.color,
    colors.titaniumYellow.color,
    colors.munsellGreen.color,
    colors.vividOrchid.color,
    colors.blue.color,
    colors.byzontine.color,
    colors.uclaBlue.color,
  ];

  const getTag = (mainText: string) => {
    const bgColor = backGrounds[hash(mainText, backGrounds.length)];
    return (
      <View
        style={[
          { backgroundColor: bgColor, borderColor: bgColor },
          styles.tagContainer,
        ]}
      >
        <Text style={styles.tagText}>{titleTruncate(mainText, 12)}</Text>
      </View>
    );
  };

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Customers Name & ID':
          return '13vw';
        case 'Mobile Number':
          return '13vw';
        case 'Divisions':
          return '7vw';
        default:
          return '5vw';
      }
    };
    const marginLeft = headerText === 'Divisions' ? -106 : 0;

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          marginLeft,
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            ...fontConfig.default.regular,
          }}
        >
          {headerText}
        </div>
      </div>
    );
  };

  const onSubmit = (props: RemoveRequest) => {
    removeCustomer(props);
  };

  const columns = [
    {
      id: 'customer',
      Header: () => tableHeader('Customers Name & ID'),
      accessor: (data: CustomerData) => {
        return (
          <div style={{ width: '13vw', flexDirection: 'column' }}>
            <div
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {data?.customerName}
            </div>
            <div
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.manatee.color,
              }}
            >
              {`#${data?.customerCode}`}
            </div>
          </div>
        );
      },
    },
    {
      id: 'mobile',
      Header: () => tableHeader('Mobile Number'),
      accessor: (data: CustomerData) => {
        return (
          <div style={{ width: '13vw' }}>
            <div
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {`${data?.mobile?.slice(3)}`}
            </div>
          </div>
        );
      },
    },
    {
      id: 'Divisions',
      Header: () => tableHeader('Divisions'),
      accessor: (data: CustomerData) => {
        const maxLimit = 2;
        return (
          <View style={{ width: '5vw' }}>
            <View style={{ flexDirection: 'row', marginLeft: -108 }}>
              {data?.divisions && (
                <>
                  {data?.divisions
                    .slice(0, maxLimit)
                    .map((item) => getTag(item.name))}
                  {data?.divisions.length > maxLimit && (
                    <View
                      style={[
                        styles.tagContainer,
                        {
                          backgroundColor: colors.transparent.color,
                          borderColor: colors.transparent.color,
                        },
                      ]}
                    >
                      <TouchableOpacity>
                        <Text
                          style={[
                            styles.extraValue,
                            {
                              borderColor:
                                backGrounds[
                                  hash(
                                    `+ ${data?.divisions.length - maxLimit}`,
                                    backGrounds.length
                                  )
                                ],
                            },
                          ]}
                        >
                          {`+ ${data?.divisions.length - maxLimit}`}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </>
              )}
            </View>
          </View>
        );
      },
    },
    // {
    //   id: 'edit',
    //   Header: () => tableHeader(''),
    //   accessor: (data: CustomerData) => {
    //     return (
    //       <>
    //         <Popup
    //           ref={ref}
    //           trigger={
    //             <div style={{ width: '5vw' }}>
    //               <div
    //                 style={{
    //                   backgroundColor: colors.onyx.color,
    //                   borderRadius: 6,
    //                   paddingLeft: 20,
    //                   paddingRight: 20,
    //                   paddingTop: 10,
    //                   paddingBottom: 10,
    //                   marginTop: 10,
    //                   marginBottom: 10,
    //                   alignItems: 'center',
    //                 }}
    //               >
    //                 <div
    //                   style={{
    //                     ...fontConfig.default.medium,
    //                     fontSize: 12,
    //                     color: colors.white.color,
    //                     textAlign: 'center',
    //                   }}
    //                 >
    //                   Edit
    //                 </div>
    //               </div>
    //             </div>
    //           }
    //           on={['click']}
    //           position={['bottom right', 'bottom left', 'bottom center']}
    //           arrowStyle={{ color: '#34353e' }}
    //           contentStyle={{ zIndex: 99999 }}
    //           closeOnEscape
    //           closeOnDocumentClick
    //         >
    //           <TouchableOpacity
    //             onPress={() => {
    //               setSelectedId(data?.id);
    //               variant === 'cfa' && setOpenModal(true);
    //               ref?.current?.close();
    //             }}
    //           >
    //             <View
    //               style={{
    //                 backgroundColor: '#34353e',
    //                 paddingHorizontal: 20,
    //                 paddingVertical: 10,
    //                 width: 'auto',
    //               }}
    //             >
    //               <Text
    //                 style={{
    //                   color: 'white',
    //                   fontSize: 14,
    //                   fontFamily: 'Fira Sans',
    //                 }}
    //               >
    //                 Remove Customer
    //               </Text>
    //             </View>
    //           </TouchableOpacity>
    //         </Popup>
    //         {selectedId ===
    //           data?.id && (
    //             <SearchModal
    //               openModal={openModal}
    //               onClose={() => setOpenModal(false)}
    //               variant={'remove-division'}
    //               onSubmit={(id: string) => {
    //                 const props = {
    //                   divisionId: id,
    //                   customerId: data?.id,
    //                   fulfillmentLocationId: locationId ? locationId : '',
    //                 };
    //                 onSubmit(props);
    //               }}
    //               updatedItems={data.divisions}
    //               multiSelect={false}
    //             />
    //           )}
    //       </>
    //     );
    //   },
    // },
  ];

  return (
    <View style={{ flex: 1, maxHeight: '85%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <ReactTable
          columns={columns}
          data={data ?? []}
          isCustomer={false}
          rowBorder={false}
          navigation={() => {}}
          padding={4}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tagContainer: {
    borderWidth: 0.5,
    borderRadius: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 2,
    marginVertical: 3,
    alignItems: 'center',
  },
  tagText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
    lineHeight: 25,
  },
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    marginLeft: -4,
    borderType: 'solid',
    borderWidth: 1,
    padding: 3,
    borderRadius: 4,
    ...fontConfig.default.regular,
  },
});

export default CustomerList;
