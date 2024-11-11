import React, { useContext } from 'react';
import './list.scss';
import IconWithText from './icon-with-text';
import TexitWithBgColor from './text-with-bg-color';
import { ThemeContext, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

interface EditPriceListProps {
  code: string;
  name: string;
  type: string;
  status: string;
  createdOn: string;
  criteria: string;
  configName: string;
  onClick: () => void;
}

export const PriceListSearchCard = (props: EditPriceListProps) => {
  const {
    code = '',
    createdOn = '',
    criteria = '',
    name = '',
    status = '',
    type = '',
    configName,
    onClick,
  } = props || {};
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getColor = (status: string) => {
    if (status === 'EXPIRED' || status === 'DEACTIVATE') {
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
  return (
    <div className="price-list-search-card-mainCon">
      <div className="price-list-search-items">
        <div className="price-list-search-card-row">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '16px',
              color: `${colors.raisinBlack.secondary}`,
            }}
          >
            Code:{code}
          </span>
          <IconWithText
            title={''}
            iconProps={
              status !== 'Draft'
                ? {
                    text: criteria === configName ? 'Applied' : 'Not Apllied',
                    textColor: criteria === configName ? '#249F6C' : '#8C5E00',
                    size: 14,
                    iconName:
                      criteria === configName ? 'checkcircle' : 'warning',
                    iconType: 'antdesign',
                    iconColor: criteria === configName ? '#249F6C' : '#DA9100',
                  }
                : {}
            }
          />
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '16px',
              color: `${colors.raisinBlack.secondary}`,
            }}
          >
            | Name: {name}
          </span>
          <TexitWithBgColor
            text={status.toUpperCase()}
            bgColor={getColor(status.toLocaleUpperCase()).bgColor}
            fontColor={getColor(status.toLocaleUpperCase()).fontColor}
          />
        </div>
        <div className="price-list-search-card-row">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: `${colors.gray.primary}`,
            }}
          >
            Created On: {createdOn} | Type: {type} | Criteria: {criteria}
          </span>
        </div>
      </div>
      <div className="price-list-search-card-row" onClick={() => onClick()}>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '12px',
            color: '#32A7E8',
          }}
        >
          View Details
        </span>
        <Icon
          type={'font-awesome'}
          name={'arrow-circle-right'}
          color={colors.steelBlue.color}
          size={12}
        />
      </div>
    </div>
  );
};

export default PriceListSearchCard;
