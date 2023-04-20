import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {
  useRemoveCustomerFromCfaAndDivisionMutation,
  RemoveRequest,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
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
  const [selectDivisionId, setSelectDivisionId] = useState('');
  const [removeCustomer, removeCustomerRes] =
    useRemoveCustomerFromCfaAndDivisionMutation();

  React.useEffect(() => {
    if (removeCustomerRes?.isSuccess) {
      fetchCustomers && fetchCustomers();
      setOpenModal(false);
    }
  }, [removeCustomerRes]);
  const backGrounds = [colors.manatee.color];

  const getTag = (mainText: string, truncate: number, styleType: number) => {
    const bgColor = backGrounds[hash(mainText, backGrounds.length)];
    const width = styleType === 0 ? 80 : 'auto';
    return (
      <View
        style={[
          { backgroundColor: bgColor, borderColor: bgColor },
          styles.tagContainer,
          { width },
        ]}
      >
        <Text style={styles.tagText}>{titleTruncate(mainText, truncate)}</Text>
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
    let marginLeft = headerText === 'Divisions' ? -106 : 0;
    if (headerText === 'Mobile Number') {
      marginLeft = -25;
    }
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
                width: '9vw',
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
          <div style={{ width: '13vw', marginLeft: -25 }}>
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
        // const marginBottom = selectDivisionId === data?.id ? 37: 0;
        return (
          <View
            style={{
              width: '5vw',
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            {/* {selectDivisionId === data?.id && (
              <View
                style={[
                  styles.blur,
                  {
                    height: Dimensions.get('screen').height,
                    width: Dimensions.get('screen').width,
                  },
                ]}
              />
            )} */}
            {data?.divisions && (
              <View
                style={{
                  flexDirection: 'row',
                  marginLeft: -108,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: 225,
                }}
              >
                <View style={{ flexDirection: 'row' }}>
                  {data?.divisions
                    .slice(0, maxLimit)
                    .map((item) => getTag(item.name, 11, 0))}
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
                      <Popup
                        ref={ref}
                        trigger={
                          <View
                            style={[
                              {
                                borderColor:
                                  backGrounds[
                                    hash(
                                      `+ ${data?.divisions.length - maxLimit}`,
                                      backGrounds.length
                                    )
                                  ],
                              },
                              styles.tagContainer2,
                            ]}
                          >
                            <Text style={[styles.extraValue]}>
                              {selectDivisionId === data?.id
                                ? ' – '
                                : `+ ${data?.divisions.length - maxLimit}`}
                            </Text>
                          </View>
                        }
                        onOpen={() => setSelectDivisionId(data?.id)}
                        onClose={() => setSelectDivisionId('')}
                        on={['click']}
                        position={['left center', 'bottom center']}
                        arrowStyle={{ color: '#34353e' }}
                        contentStyle={{ zIndex: 99999 }}
                        closeOnEscape
                        closeOnDocumentClick
                      >
                        <TouchableOpacity
                          onPress={() => {
                            ref?.current?.close();
                          }}
                        >
                          <View
                            style={{
                              backgroundColor: '#34353e',
                              height: 'auto',
                              width: 230,
                              flexDirection: 'row',
                              flexWrap: 'wrap',
                            }}
                          >
                            {data?.divisions.map((item) => (
                              <View style={{ flexGrow: 1 }}>
                                {getTag(item.name, item.name.length, 1)}
                              </View>
                            ))}
                          </View>
                        </TouchableOpacity>
                      </Popup>
                    </View>
                  )}
                </View>
                <View>
                  <Popup
                    ref={ref}
                    trigger={
                      <View>
                        <Icon
                          type="material"
                          name="edit"
                          size={24}
                          color={colors.manatee.color}
                        />
                      </View>
                    }
                    on={['click']}
                    position={['bottom right', 'bottom left', 'bottom center']}
                    arrowStyle={{ color: '#34353e' }}
                    contentStyle={{ zIndex: 99999 }}
                    closeOnEscape
                    closeOnDocumentClick
                  >
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedId(data?.id);
                        variant === 'cfa' && setOpenModal(true);
                        ref?.current?.close();
                      }}
                    >
                      <View
                        style={{
                          backgroundColor: '#34353e',
                          paddingHorizontal: 20,
                          paddingVertical: 10,
                          width: 'auto',
                        }}
                      >
                        <Text
                          style={{
                            color: 'white',
                            fontSize: 14,
                            fontFamily: 'Fira Sans',
                          }}
                        >
                          Remove Customer
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </Popup>
                  {selectedId === data?.id && (
                    <SearchModal
                      openModal={openModal}
                      onClose={() => setOpenModal(false)}
                      variant={'remove-division'}
                      onSubmit={(id: string) => {
                        const props = {
                          divisionId: id,
                          customerId: data?.id,
                          fulfillmentLocationId: locationId ? locationId : '',
                        };
                        onSubmit(props);
                      }}
                      updatedItems={data.divisions}
                      multiSelect={false}
                    />
                  )}
                </View>
              </View>
            )}
          </View>
        );
      },
    },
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
    borderRadius: 3,
    paddingHorizontal: 4,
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
    padding: 3,
    ...fontConfig.default.regular,
  },
  tagContainer2: {
    borderType: 'solid',
    borderWidth: 1,
    borderRadius: 4,
    minWidth: 25,
    marginLeft: -4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'blur(5px)',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});

export default CustomerList;
