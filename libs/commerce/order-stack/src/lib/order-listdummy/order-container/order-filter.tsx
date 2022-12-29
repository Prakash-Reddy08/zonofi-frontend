import React from 'react';
import { OrderStatusTypes } from '@zonofi/shared';
import { Pressable, Text, View } from 'react-native';
// import { SVGS } from '../../../../../Assets';
const Filters = (props: any) => {
  const {
    toggleFilter,
    filters,
    setIsModalOpen,
    transactionType,
    selectedCustomer,
  } = props;

  const filterType = Array.from(filters?.keys());

  const renderSingleFilter = ({ name, type }: any, index: number) => (
    <Pressable
      onPress={() => {
        toggleFilter(type);
      }}
      key={index}
      style={{
        flexDirection: 'row',
        backgroundColor: '#1a1b23',
        borderRadius: 17,
        marginRight: 5,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 5,
        paddingRight: 10,
        paddingBottom: 5,
        paddingLeft: 10,
      }}
    >
      <Text style={{ color: '#a1a3b4', fontSize: 12, paddingRight: 5 }}>
        {name === 'PAYMENT AUTHORIZED' ? 'ACTIVE' : name}
      </Text>
      {filterType.includes(type) ? (
        <View
          style={{
            width: 18,
            height: 18,
            backgroundColor: '#00c17f',
            borderRadius: 9,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
          }}
        >
          {/* <SVGS.CheckCircleIcon
            fontSize={'small'}
            htmlColor="#fff"
            style={{
              fontSize: '1rem',
              paddingLeft: '2px',
              paddingTop: '-4px',
              textAlign: 'center',
            }}
          /> */}
        </View>
      ) : (
        <Text
          style={{
            width: 18,
            height: 18,
            backgroundColor: '#0f0f12',
            borderWidth: 1,
            borderColor: '#21222b',
            borderRadius: 9,
          }}
        />
      )}
    </Pressable>
  );

  const renderCustomerFilter = () => (
    <Pressable
      onPress={() => {
        setIsModalOpen(true);
      }}
      key={3}
      //   className="filterView"
    >
      <View style={{ paddingRight: 5 }}>
        Customer
        {/* <FiberManualRecordIcon style={{ fontSize: 7 }} /> */}
        <Text style={{ color: 'white' }}>
          {selectedCustomer ? selectedCustomer.workspaceName : ''}
        </Text>
      </View>
      {selectedCustomer ? (
        <View
          style={{
            width: 18,
            height: 18,
            backgroundColor: '#00c17f',
            borderRadius: 9,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
          }}
        >
          {/* <SVGS.CheckCircleIcon
            fontSize={'small'}
            htmlColor="#fff"
            style={{
              fontSize: '1rem',
              paddingLeft: 2,
              paddingTop: -4,
              textAlign: 'center',
            }}
          /> */}
        </View>
      ) : (
        <View
          style={{
            width: 18,
            height: 18,
            backgroundColor: '#0f0f12',
            borderWidth: 1,
            borderColor: '#21222b',
            borderRadius: 9,
          }}
        />
      )}
    </Pressable>
  );

  return (
    <View
      style={{
        flexDirection: 'row',
        paddingTop: 12,
        paddingLeft: 5,
        backgroundColor: '#21222b',
        paddingRight: 10,
        marginLeft: 7,
      }}
    >
      {OrderStatusTypes?.map(renderSingleFilter)}
      {transactionType === 'S' && renderCustomerFilter()}
    </View>
  );
};

export default Filters;
