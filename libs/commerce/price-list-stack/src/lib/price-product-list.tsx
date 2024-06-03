import React, { useContext, useState } from 'react';
import './list.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  InputText,
  Switch,
  ThemeContext,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  StringInputItemOptions,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { CustomHeader } from '@zonofi/seller-design-system';
import { TexitWithBgColor } from './text-with-bg-color';
import Icon from 'react-native-easy-icon';

export const PriceProductList = () => {
  const currentTheme = useContext(ThemeContext);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [modified, setModified] = useState(false);
  const { theme } = currentTheme;
  const columnConfig = useAppSelector(
    getConfigByTableKey('priceProductListConfig')
  );
  const columns = useReactTableCell(columnConfig);
  const RupeeSymbol = () => (
    <div
      style={{
        backgroundColor: '#F1F2F4',
        padding: '9px 8px',
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#414854',
        }}
      >
        ₹
      </span>
    </div>
  );

  const SwitchButton = () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Switch
        isEnable={modified}
        onChange={() => {
          setModified(!modified);
        }}
      />
      <span
        style={{
          fontSize: '14px',
          ...theme.fontConfig.regular,
          color: '#091E42',
        }}
      >
        Show Modified
      </span>
    </div>
  );

  const mockData = [
    {
      sNo: 1,
      skuCode: '310747610684344653',
      productTitle: 'BB Royal Cumin/Jeera/Jeerige - Whole, 50 G',
      status: 'ACTIVE',
      categories: 'MASALAS & SPICES',
      sellingPrice: 90,
      marginPrice: 20,
    },
  ];

  const getColor = (status: string) => {
    if (status === 'EXPIRED') {
      return {
        bgColor: '#C935321A',
        fontColor: '#C93532',
      };
    } else if (status === 'SCHEDULED') {
      return {
        bgColor: '#DBE9FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'DRAFT') {
      return {
        bgColor: '#F1F2F4',
        fontColor: '#626F86',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const getRowData = () => {
    return mockData.map((item, index) => ({
      sNo: item.sNo,
      productTitle: item.productTitle,
      skuCode: {
        title: item.skuCode,
        isHyperLink: true,
        navigate: () => console.log('Item index', index),
      },
      status: (
        <TexitWithBgColor
          text={item.status.toUpperCase()}
          bgColor={getColor(item.status).bgColor}
          fontColor={getColor(item.status).fontColor}
        />
      ),
      categories: (
        <TexitWithBgColor
          text={item.categories}
          bgColor={'#FFF3DC'}
          fontColor={'#B27800'}
        />
      ),
      sellingPrice: (
        <InputText
          name={'sellingPrice'}
          onChange={() => {}}
          startAdornment={<RupeeSymbol />}
          textDirection="rtl"
        />
      ),
      marginPrice: (
        <InputText
          name={'marginPrice'}
          onChange={() => {}}
          startAdornment={<RupeeSymbol />}
          textDirection="rtl"
        />
      ),
    }));
  };

  return (
    <div className="from-header">
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'other']}
        heading={{ text: 'Price List' }}
        filter={{
          stringInputItemOptions: [StringInputItemOptions.skuCode],
          listInputItemOptions: [
            ListInputItemOptions.activeStatus,
            ListInputItemOptions.cfa,
            ListInputItemOptions.divisions,
            ListInputItemOptions.categories,
          ],
        }}
        columnsFilter={{
          columns: [{ name: 'Customer', key: '1' }, { name: 'CFA' }],
          setColumns: (val) => {
            console.log('Val', val);
          },
        }}
        search={{
          handleKeyEnter: () => {},
          // renderSearchCard: renderSearchCard,
          // searchData: SearchResponse?.data?.cfas,
          placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
          showSearchCard: showSearchCard,
          // isLoading: {false},
        }}
        extraJSXElements={[<SwitchButton />]}
      />
      <AllInclusiveTable
        columns={columns}
        data={getRowData()}
        wrapperClassName={'fixActionColumn'}
      />
    </div>
  );
};

export default PriceProductList;
