import React, { useState } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../Assets';
import { AppliedSmartFilterView } from '../SmartFilter';
import ProductSummaryItem from './ProductSummaryItem';
const ProductsHeader = (props) => {
  const {
    records,
    startRecord,
    endRecord,
    totalRecords,
    setPageNo,
    pageNo,
    lastPage,
    isSearchActive,
    setIsSearchActive,
    searchKey,
    setSearchKey,
  } = props;
  const [text, setText] = useState(searchKey);

  const dummyData = [
    {
      text: 'Total Inactive',
      value: '25,000',
      color: '#E85B49',
    },
    {
      text: 'Total Inactive',
      value: '10,250,00',
      color: '#1EC17F',
    },
    {
      text: 'Total Under Schemes',
      value: '10,000',
      color: '#D59351',
    },
  ];
  const renderPagination = () => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            fontSize: 14,
            color: '#FFFFFF',
          }}
        >
          {`${startRecord} - ${endRecord} of ${totalRecords}`}
        </Text>
        <TouchableOpacity
          onPress={() => setPageNo(pageNo - 1)}
          disabled={pageNo === 1}
        >
          <Icon
            type="entypo"
            name="chevron-left"
            color={pageNo === 1 ? '#4A4C58' : '#9295A5'}
            size={25}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPageNo(pageNo + 1)}
          disabled={pageNo === lastPage}
        >
          <Icon
            type="entypo"
            name="chevron-right"
            color={pageNo === lastPage ? '#4A4C58' : '#9295A5'}
            size={25}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const renderSearch = () => {
    return (
      <View style={styles.searchBarView}>
        <View style={styles.inputView}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search product..."
            placeholderTextColor="#9295a5"
            style={[
              {
                color: 'white',
                paddingVertical: 0,
                width: '21rem',
              },
            ]}
          />
          <Icon
            name="close"
            type="antdesign"
            size={20}
            color={'#9295A5'}
            onPress={() => {
              setText('');
              setSearchKey('');
            }}
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity onPress={() => setSearchKey(text)}>
            <Text style={[styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            setIsSearchActive(false);
            setSearchKey('');
          }}
        >
          <img src={SVGS.CloseIconSVG} alt="" height="20px" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.header}>
      <View
        style={{
          flexDirection: 'row',
          width: '50%',
          justifyContent: 'space-between',
        }}
      >
        {/* <Text style={styles.text}>Product View</Text>
        <View style={styles.records}>
          <Text
            style={{
              color: '#9295A5',
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            Total Records . {totalRecords}
          </Text>
        </View>
      </View>
      <View style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        {!isSearchActive ? (
          <TouchableOpacity
            onPress={() => {
              setIsSearchActive(true);
            }}
            style={styles.searchButton}
          >
            <img src={SVGS.SearchIcon} />
          </TouchableOpacity>
        ) : (
          renderSearch()
        )} */}
        {dummyData.map((item) => (
          <ProductSummaryItem
            text={item?.text}
            value={item?.value}
            color={item?.color}
          />
        ))}
      </View>
      {renderPagination()}
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '10%',
    // backgroundColor: '#232630',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    flexDirection: 'row',
    position: 'relative',
  },
  text: {
    fontFamily: 'Fira Sans',
    fontSize: 22,
    color: '#FFFFFF',
  },
  records: {
    backgroundColor: '#2D2F39',
    borderRadius: 4,
    marginTop: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pagination: {
    marginRight: '5%',
  },
  searchButton: {
    height: 18,
    width: 18,
    marginRight: 10,
    marginBottom: 10,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputView: {
    width: '30vw',
    borderColor: '#292933',
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
});

export default ProductsHeader;
