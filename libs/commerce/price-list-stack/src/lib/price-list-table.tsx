import React, { useContext } from 'react';
import { ColumnKey, ColumnConfig } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, ThemeContext, colors } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import { TouchableOpacity, View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { TexitWithBgColor } from './text-with-bg-color';
import PriceListCode from './icon-with-text';

export interface PriceListStackProps {
  columnConFig: Record<ColumnKey, ColumnConfig>;
}

export function PriceListTable(props: PriceListStackProps) {
  const { columnConFig } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = useReactTableCell(columnConFig);

  const data = [
    {
      code: 'PRJ001',
      name: 'Website Redesign',
      createdOn: '2024-01-15',
      type: 'Development',
      criteria: 'Complete redesign of the company website',
      status: 'ACTIVE',
      noOfProducts: 5,
    },
    {
      code: 'MK002',
      name: 'Marketing Campaign Q3',
      createdOn: '2024-02-10',
      type: 'Marketing',
      criteria: 'CFA-Customer',
      status: 'DRAFT',
      noOfProducts: 8,
    },
    {
      code: 'HR003',
      name: 'Employee Onboarding',
      createdOn: '2024-03-05',
      type: 'Human Resources',
      criteria: 'Streamline the onboarding process for new hires',
      status: 'EXPIRED',
      noOfProducts: 2,
    },
    {
      code: 'FN004',
      name: 'Budget Review',
      createdOn: '2024-01-25',
      type: 'Finance',
      criteria: 'CFA-Customer',
      status: 'Schedule',
      noOfProducts: 1,
    },
    {
      code: 'IT005',
      name: 'Server Upgrade',
      createdOn: '2024-04-12',
      type: 'IT',
      criteria: 'Upgrade servers to improve performance',
      status: 'ACTIVE',
      noOfProducts: 3,
    },
  ];

  const EditAction = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        cursor: 'pointer',
      }}
    >
      <Popup
        trigger={
          <View>
            <Icon
              type={'feather'}
              name={'more-vertical'}
              color={colors.manatee.color}
              size={25}
            />
          </View>
        }
        on={['click']}
        position={['bottom right', 'top right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.tag }}
      >
        <View
          style={{
            shadowColor: colors.black.color,
            shadowOpacity: 0.29,
            shadowRadius: 12,
            shadowOffset: { height: 4, width: 0 },
            backgroundColor: colors.white.color,
            borderWidth: 1,
            borderColor: '#C9CCD680',
            borderRadius: 4,
            paddingVertical: 6,
            minWidth: 100,
          }}
        >
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                style={{
                  backgroundColor: hovered ? '#4481B41F' : 'white',
                  paddingLeft: 8,
                  paddingVertical: 6,
                  paddingRight: 12,
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 10,
                  alignItems: 'center',
                }}
                onPress={() => console.log('ABCDE')}
              >
                <Icon
                  type={'antdesign'}
                  name={'download'}
                  size={14}
                  color="#8D9198"
                />
                <Text
                  style={[
                    {
                      fontSize: 14,
                      color: theme.text.primary,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  Download List
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        </View>
      </Popup>
    </div>
  );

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
    return data.map((item, index) => ({
      name: {
        title: item.name,
        isHyperLink: true,
        navigate: () => console.log('Item index', index),
      },
      code: (
        <PriceListCode
          title={item.code}
          iconWithText={{
            text: item.criteria === 'CFA-Customer' ? 'Applied' : 'Not Apllied',
            textColor: item.criteria === 'CFA-Customer' ? '#249F6C' : '#8C5E00',
            size: 14,
            iconName:
              item.criteria === 'CFA-Customer' ? 'checkcircle' : 'warning',
            iconType: 'antdesign',
            iconColor: item.criteria === 'CFA-Customer' ? '#249F6C' : '#DA9100',
          }}
        />
      ),
      type: item.type,
      status: (
        <TexitWithBgColor
          text={item.status.toUpperCase()}
          bgColor={getColor(item.status).bgColor}
          fontColor={getColor(item.status).fontColor}
        />
      ),
      numProducts: item.noOfProducts,
      createdOn: item.createdOn,
      criteria: item.criteria,
      options: <EditAction />,
    }));
  };

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowData()}
      wrapperClassName={'fixActionColumn'}
    />
  );
}

export default PriceListTable;
