import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { SVGS } from '../../Assets';
import { ThemeContext } from '@zonofi/shared';

const SettlementHeader = (props) => {
  const { onNextPage, onPreviousPage, pagination } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        width: '99%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
      }}
    >
      <View
        style={{
          height: 30,
          justifyContent: 'center',
          alignItems: 'flex-end',
          padding: 15,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}
        >
          <Text
            style={[
              styles.totalRecordText,
              {
                color: theme.text.primary,
              },
            ]}
          >
            {`${pagination.startRecord ?? 0}-${pagination.endRecord ?? 0} of ${
              pagination.totalCount ?? 0
            }`}
          </Text>
          <TouchableOpacity
            disabled={pagination.pageNo === 1 ? true : false}
            onPress={() => {
              onPreviousPage();
            }}
            style={styles.leftArrowStyle}
          >
            <img
              style={{ height: '20px', width: '20px' }}
              src={
                pagination.pageNo === 1
                  ? SVGS.LeftArrowCircleIcon
                  : SVGS.LeftArrowCircleIconActive
              }
              alt="<"
            />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={
              pagination.endRecord === pagination.totalCount ? true : false
            }
            onPress={() => {
              onNextPage();
            }}
            style={[styles.rightArrowStyle, {}]}
          >
            <img
              style={{ height: '20px', width: '20px' }}
              src={
                pagination.endRecord === pagination.totalCount
                  ? SVGS.RightArrowCircleIcon
                  : SVGS.RightArrowCircleIconActive
              }
              alt=">"
            />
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
    textAlign: 'right',
  },
  leftArrowStyle: {
    marginLeft: '5%',
    marginRight: 5,
    height: 20,
    width: '10%',
  },
  rightArrowStyle: {
    marginLeft: '7%',
    height: 20,
    width: '10%',
  },
});
export default SettlementHeader;
