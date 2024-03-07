import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import {
  UseTableConfigSelector,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  Environment,
  getConfigValue,
  LoadingSpinner,
  Tag,
  textInputValidate,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
/* eslint-disable-next-line */
export interface ProductCfaListProps {
  data: Cfa[];
  isLoading: boolean;
  type: string;
  division: any[];
}

const divisions = ['SENORA', 'Cross Div Pharma', 'MILMET'];

export const ProductCfaList: React.FC<ProductCfaListProps> = ({
  data,
  isLoading,
  type,
  division,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState(data);
  const [sortDirection, setSortDirection] = useState('');
  const [sortBy, setSortBy] = useState('');

  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  useEffect(() => {
    if (value !== '') {
      const result = data?.filter(
        (x) =>
          x?.supplierName.toLowerCase().includes(value.toLowerCase()) ||
          (x?.cfaCode && x?.cfaCode.toLowerCase().includes(value.toLowerCase()))
      );
      setCfaDetails(result);
    } else {
      setCfaDetails(data);
    }
  }, [value]);

  useEffect(() => {
    setCfaDetails(data);
  }, [data]);

  const columnConfig = UseTableConfigSelector('ProductsCfa');

  const columnsSet = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        style={{
          text: theme.text.primary,
          borderColor: theme.disabledButton.background,
          backgroundColor: theme.primary,
          borderRadius: 4,
        }}
        label={text}
        iconLeft={
          <Image
            source={{ uri: image }}
            style={{
              alignSelf: 'center',
              height: 10,
              width: 10,
              padding: 3,
            }}
          />
        }
      />
    );
  };

  const getRowCellDataMap = (List: Cfa[]) => {
    console.log(List, 'cfa data in product details drawer');
    return List.map((item, i) => {
      return {
        cfa: [
          item?.supplierName,
          <Text
            style={{
              color: colors.metallicSilver.primaryShade,
            }}
          >
            {`#${item?.cfaCode}`}
          </Text>,
        ],
        currentStock: '-' /* {`${item?.mobile.slice(3)}`} */,
        moq: item.minOrderQty,
        divisions: isZonoDigital ? (
          division[0]?.name
        ) : (
          <></>
          // <CustomPopUp
          //   icon={
          //     <p
          //       style={{
          //         fontSize: 14,
          //         color: theme.text.primary,
          //         fontFamily: theme.fontConfig.regular.fontFamily,
          //         padding: 0,
          //         margin: 0,
          //         marginBottom: 3,
          //         cursor: 'pointer',
          //       }}
          //     >
          //       {`+ ${divisions.length}`}
          //     </p>
          //   }
          //   event="hover"
          //   content={
          //     <div
          //       style={{
          //         flexDirection: 'row',
          //         display: 'flex',
          //       }}
          //     >
          //       {divisions.map((item, index) => {
          //         return getTag(
          //           item,
          //           item === 'New' ? SVGS.New : SVGS.Folder,
          //           index
          //         );
          //       })}
          //     </div>
          //   }
          // />
        ),
      };
    });
  };

  return (
    <View style={{ flex: 1, margin: 20 }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <View
            style={{
              borderWidth: 1,
              height: 35,
              borderColor: '#5281B080',
              flexDirection: 'row',
              borderRadius: 6,
              paddingHorizontal: 10,
              marginBottom: 14,
              alignItems: 'center',
              marginHorizontal: 20,
              marginVertical: 15,
            }}
          >
            <Icon
              type={'feather'}
              name={'search'}
              size={20}
              style={{ marginRight: 10 }}
              color={colors.gray.primary}
            />
            <TextInput
              style={{ width: '90%' }}
              theme={{
                colors: {
                  primary: colors.transparent.color,
                  text: theme.text.primary,
                  accent: colors.transparent.color,
                  background: colors.transparent.color,
                  placeholder: '#1D1D2240',
                },
                fonts: {
                  regular: {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                },
              }}
              underlineColor={colors.transparent.color}
              value={value}
              onChangeText={(text) => {
                if (textInputValidate(text).success) {
                  setValue(text);
                }
              }}
              placeholder={'Search by CFA name or Id'}
            />
          </View>
          {!_.isEmpty(cfaDetails) ? (
            <AllInclusiveTable
              columns={columnsSet}
              data={getRowCellDataMap(cfaDetails)}
            />
          ) : cfaDetails?.length === 0 && value ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: '50%',
              }}
            >
              <EmptyView
                image={SVGS.NoCFA}
                header={`No CFAs are linked to the ${type}`}
                subHeader={''}
                action={{ text: 'Clear search', function: () => setValue('') }}
              />
            </View>
          ) : null}
        </>
      )}
    </View>
  );
};

export default ProductCfaList;
