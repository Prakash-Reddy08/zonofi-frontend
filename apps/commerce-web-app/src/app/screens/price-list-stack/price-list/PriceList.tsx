import { CustomHeader } from '@zonofi/seller-design-system';
import '../price-list.scss';
import {
  ListInputItemOptions,
  dispatch,
  getConfigByTableKey,
  updateColumnToggleState,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import Icon from 'react-native-easy-icon';
import { PriceListTable } from '@zonofi/commerce-price-list-stack';
import { useNavigate } from 'react-router-dom';

export const PriceList: React.FC = () => {
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const navigate = useNavigate(); // navigation
  const [showSearchCard, setShowSearchCard] = useState(true);

  // price list config
  const columnConfig = useAppSelector(getConfigByTableKey('priceListConfig'));

  // const navigateFunctions = useAppSelector(getNavigateFunctions);
  // const goToUploadCfa = () => {
  //   return navigateFunctions.navigateToUploadCfa();
  // };

  const CreatePriceList = () => {
    return (
      <div style={{ position: 'relative' }}>
        <div
          className="dropDownBox"
          onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST_UPLOAD)}
        >
          <div className="dropDownList">
            <Icon
              type={'entypo'}
              name={'circle-with-plus'}
              size={14}
              style={{ marginTop: '2px' }}
              color="#33A7E8"
            />
            <span
              style={{
                fontSize: '16px',
                lineHeight: '16px',
                ...theme.fontConfig.medium,
                color: '#33A7E8',
              }}
            >
              Create Price List
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        flex: 1,
        overflow: 'hidden',
        borderRadius: 6,
        marginHorizontal: 10,
        marginBottom: 10,
        marginTop: 10,
      }}
    >
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'columns',
            'filter',
            'other',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Price List' }}
          pagination={{
            startRecord: 0, //response?.data?.startRecord ?? 0,
            endRecord: 0, //response?.data?.endRecord ?? 0,
            totalRecords: 0, //response.data?.totalRecords ?? 0,
            setPageNo: () => {},
            pageNo: 1,
            lastPage: 0, //Math.ceil(response?.data?.totalRecords / pageDetails),
            setPageSize: () => {}, //onSelectPage,
            pageSize: 10, //pageDetails,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfaStatus,
              ListInputItemOptions.states,
              ListInputItemOptions.cfaCustomers,
            ],
          }}
          columnsFilter={{
            columns: [{ name: 'Customer', key: 'customer' }, { name: 'Cfa', key:'cfa' }],
            setColumns: (val) => {
              console.log("🚀 ~ val:", val)
              dispatch(updateColumnToggleState({
                key:'priceListConfig',
                toggleColumn: val.key
              }));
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
          extraJSXElements={[<CreatePriceList />]}
        />
      </div>
      <div style={{ zIndex: -1 }}>
        <PriceListTable columnConFig={columnConfig} />
      </div>
    </LinearGradientCard>
  );
};
