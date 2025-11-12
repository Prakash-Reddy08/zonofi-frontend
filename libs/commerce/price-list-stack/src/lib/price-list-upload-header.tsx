import React, { useContext, useMemo } from 'react';
import './list.scss';
import Icon from 'react-native-easy-icon';
import {
  Button,
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { PriceListState } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';

interface PriceListUploadHeaderProps {
  priceListData: PriceListState;
  page: number;
  onClickBack: () => void;
  onContinue: () => void;
}

export const PriceListUploadHeader: React.FC<PriceListUploadHeaderProps> = ({
  onClickBack,
  page,
  priceListData,
  onContinue,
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

  const { code, name, codeErr, cfaIds, customerIds, segmentIds } =
    priceListData;

  const disableButton = useMemo(() => {
    const disable =
      !(
        code &&
        !codeErr &&
        name &&
        (segmentIds?.length !== 0 ||
          cfaIds.length !== 0 ||
          customerIds.length !== 0)
      ) && page === 1;
    return disable;
  }, [cfaIds, code, name, page, codeErr, segmentIds, customerIds]);

  return (
    <div
      className="header"
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <div className="left">
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              onClikBackButton();
            }}
          >
            <Icon
              type={'entypo'}
              name={'chevron-thin-left'}
              size={16}
              style={{ marginTop: 2 }}
            />
          </div>
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: `${colors.raisinBlack.secondary}`,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {getUpdatePriceListValue()
              ? priceListData.name
              : 'Create Price List'}
            <GetString
              fontSize="10px"
              fontColor="#595959"
              style={{
                textDecoration: 'underline',
                textDecorationColor: '#595959',
                cursor: 'pointer',
              }}
              onClick={() => {
                onClikBackButton();
              }}
              text={'Price List'}
            />
          </div>
        </div>
        <div
          className="center"
          style={{
            marginTop: '16px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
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
                color: `${
                  page === 3 ? colors.raisinBlack.secondary : '#758195'
                }`,
              }}
            >
              Review
            </div>
          </div>
        </div>
        <div style={{ width: '164px' }}>
          <Button
            onPress={() => onContinue()}
            plainColor={disableButton ? '#E6E6E6' : '#33A7E8'}
            variant={'plain'}
            text={
              page === 3
                ? getUpdatePriceListValue()
                  ? 'Update Rule'
                  : 'Create Rule'
                : 'Next'
            }
            disabled={disableButton}
            outerStyle={{ width: 187 }}
            style={{
              height: 40,
              justifyContent: 'center',
              borderRadius: 6,
              alignItems: 'center',
              right: 0,
            }}
            textStyle={{
              ...theme.fontConfig.regular,
              fontSize: 16,
              color: '#FFFFFF',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PriceListUploadHeader;
