import React, { useContext } from 'react';
import './list.scss';
import Icon from 'react-native-easy-icon';
import { CFA_COMMERCE_APP_ROUTES, ThemeContext, colors } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { PriceListState } from '@zonofi/seller-rtk-store';

interface PriceListUploadHeaderProps {
  priceListData: PriceListState;
  page: number;
  onClickBack: () => void;
}

export const PriceListUploadHeader: React.FC<PriceListUploadHeaderProps> = ({
  onClickBack,
  page,
  priceListData,
}) => {
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

  const onClikBackButton = () => {
    if (page === 1) {
      navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
      return;
    }
    onClickBack();
  };

  return (
    <div className="header">
      <div className="left" onClick={() => onClikBackButton()}>
        <div style={{ cursor: 'pointer' }}>
          <Icon
            type={'entypo'}
            name={'chevron-thin-left'}
            size={16}
            style={{ marginTop: 2 }}
          />
        </div>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {getUpdatePriceListValue()
            ? priceListData.name
            : 'Create Price List'}
        </span>
      </div>
      <div className="center">
        <div className="criteria">
          <Icon
            type={'material-community'}
            name={'numeric-1-circle'}
            size={20}
            color={page > 1 ? '#2ABB7F' : '#091E42'}
            style={{ marginTop: 2 }}
          />
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: `${page > 1 ? '#2ABB7F' : colors.raisinBlack.secondary}`,
            }}
          >
            Criterias
          </div>
        </div>
        <div className="header-divider" />
        <div className="criteria">
          <Icon
            type={'material-community'}
            name={'numeric-2-circle'}
            size={20}
            color={page > 2 ? '#2ABB7F' : '#091E42'}
            style={{ marginTop: 2 }}
          />
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: `${
                page > 2
                  ? '#2ABB7F'
                  : page === 2
                  ? colors.raisinBlack.secondary
                  : '#758195'
              }`,
            }}
          >
            Select Products
          </div>
        </div>
        <div className="header-divider" />
        <div className="criteria">
          <Icon
            type={'material-community'}
            name={'numeric-3-circle'}
            size={20}
            style={{ marginTop: 2 }}
          />
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: `${page === 3 ? colors.raisinBlack.secondary : '#758195'}`,
            }}
          >
            Review
          </div>
        </div>
      </div>
      <div style={{ width: '164px' }}></div>
    </div>
  );
};

export default PriceListUploadHeader;
