import { SVGS } from '@zonofi/commerce-design-system';
import { CustomHeader } from '@zonofi/seller-design-system';
import './price-list.scss';
import {
  ListInputItemOptions,
  getConfigByTableKey,
  getNavigateFunctions,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSvg,
  LinearGradientCard,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Icon from 'react-native-easy-icon';
import { PriceListTable } from '@zonofi/commerce-price-list-stack';

export const PriceList: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });

  const columnConfig = useAppSelector(getConfigByTableKey('priceListConfig'));
  // for showing the dropDown icon up and down
  const [showUp, setShowUp] = useState(false);
  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const goToUploadCfa = () => {
    return navigateFunctions.navigateToUploadCfa();
  };

  const CreateCFADropdown = () => {
    return (
      <div style={{ position: 'relative' }}>
        <div className="dropDownBox" onClick={() => setShowUp(!showUp)}>
          <div className="dropDownList">
            <Icon
              type={'entypo'}
              name={'circle-with-plus'}
              size={14}
              color="#33A7E8"
            />
            <span
              style={{
                fontSize: '16px',
                ...theme.fontConfig.medium,
                color: '#33A7E8',
              }}
            >
              Create Price List
            </span>
            <Icon
              type={'antdesign'}
              name={showUp ? 'caretup' : 'caretdown'}
              size={8}
              color="#33A7E8"
            />
          </div>
        </div>
        {showUp && (
          <div className="dropDown">
            <div className="dropDownItem">
              <Icon
                type={'antdesign'}
                name={'pluscircleo'}
                size={14}
                color="#8D9198"
              />
              <span style={{ ...theme.fontConfig.regular, fontSize: '14px' }}>
                Manual
              </span>
            </div>
            <div className="dropDownItem">
              <Icon
                type={'feather'}
                name={'upload'}
                size={14}
                color="#8D9198"
              />
              <span style={{ ...theme.fontConfig.regular, fontSize: '14px' }}>
                Upload
              </span>
            </div>
          </div>
        )}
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
          right={['search', 'filter', 'other', 'break', 'pagination']}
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
            ],
          }}
          // search={{
          //   handleKeyEnter: ()=>{},
          //   renderSearchCard: renderSearchCard,
          //   searchData: SearchResponse?.data?.cfas,
          //   placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
          //   showSearchCard: {false},
          //   isLoading: {false},
          // }}
          extraJSXElements={[<CreateCFADropdown />]}
        />
      </div>
      <div style={{zIndex:-1}}>
        <PriceListTable columnConFig={columnConfig} />
      </div>
    </LinearGradientCard>
  );
};

// export default PriceList;
