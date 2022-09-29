import { ArrowCircleRight, LedgerIcon } from 'libs/zono-money/design-system/src/lib/assets/icons';
import _ from 'lodash';
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ArrowCircleLeft, LeftArrowCircleIcon } from '../../Icons';


const SettlementHeader = props => {
  const {onNextPage, onPreviousPage, pagination} = props;

  return (
    <View
      style={{
        width: '99%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
      }}>
      <View
        style={{
          height: 30,
          justifyContent: 'center',
          alignItems: 'flex-end',
          padding: 15,
        }}>
        <View style={{flexDirection: 'row'}}>
          <Text style={[styles.totalRecordText]}>
            {`${pagination.startRecord ?? 0}-${pagination.endRecord ?? 0} of ${
              pagination.totalCount ?? 0
            }`}
          </Text>
          <TouchableOpacity
            disabled={pagination.pageNo === 1 ? true : false}
            onPress={() => {
              onPreviousPage();
            }}
            style={styles.leftArrowStyle}>
            <ArrowCircleLeft color={"white"} width={52} height={62} /> 
          </TouchableOpacity>
          <TouchableOpacity
            // disabled={
            //   pagination.endRecord === pagination.totalCount ? false : true
            // }
            onPress={() => {
              onNextPage();
            }}
            style={[styles.rightArrowStyle,{
             
            }]}>
              <ArrowCircleRight color={"white"} width={52} height={62} /> 
           
          </TouchableOpacity>
        </View>
      </View>
      
    </View>
  );
};
const styles = EStyleSheet.create({
  downloadIconTouchable: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    background: '#34353E 0% 0% no-repeat padding-box',
    borderRadius: '4px',
    opacity: 1,
    backgroundColor: '#34353E',
    marginRight: '6rem',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIconTouchable: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    background: '#34353E 0% 0% no-repeat padding-box',
    borderRadius: '4px',
    opacity: 1,
    backgroundColor: '#34353E',
    marginRight: '6rem',
  },
  inputView: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    // top: 20,
    borderWidth: 2,
    borderColor: '#34353E',
    borderRadius: 6,
    width: 211,
    height: 34,
    marginRight: '8%',
  },
  textINputWithCustomer: {
    fontSize: '12rem',
    color: 'white',
    justifyContent: 'center',
    height: '35px',
    width: '100%',
    padding: 10,
  },
  searchButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
    height: 20,
    // borderColor:"red",
    // borderWidth:1,
    width:"10%"
  },
  rightArrowStyle: {
    marginRight: 5,
    height: 20,
    // borderColor:"red",
    // borderWidth:1,
    width:"10%"
  },
});
export default SettlementHeader;
