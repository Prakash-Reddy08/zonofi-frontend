import {
  CreateReturnSearch,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-masters-stack';
import {
  dispatch,
  getConfigByTableKey,
  getSearchKeyList,
  updateHeaderVisible,
  updateSearchKeyList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  DropDownOptions,
  LinearGradientCard,
  Tag,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { Image, Text, View } from 'react-native';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import moment from 'moment';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

const MOCK_DATA = [
  {
    id: 1,
    productName: 'Pure Whey Protein Powder',
    productSku: 'YU8QM9HR4S',
    batchNo: ['RIS-3ROSF9', 'Q8G-2H8D53'],
    expiryDate: moment('18/04/2023', 'DD/MM/YYYY'),
    pts: 5634,
    invoice: ['3AK9EZ21YUX4', 'PG4S98WC2YLX'],
    expired: false,
  },
  {
    id: 2,
    productName: 'Red Dental Modeling Wax',
    productSku: 'NQ204C1R0SUS',
    batchNo: ['DKS-T39742', 'C2U-PUOOUV', '4EE-QIEC35'],
    expiryDate: moment('02/04/2020', 'DD/MM/YYYY'),
    pts: 6230,
    invoice: [],
    expired: true,
  },
  {
    id: 3,
    productName: 'Zingavita Sharp Eye',
    productSku: 'LZV1SWSTHVV9',
    batchNo: ['HAD-E93942'],
    expiryDate: moment('16/04/2022', 'DD/MM/YYYY'),
    pts: 24000,
    invoice: [],
    expired: true,
  },
];

interface MockInterface {
  id: number;
  batchNo: DropDownOptions[];
  product: { name: string; sku: string };
  expiryDate: string;
  pts: number;
  invoiceNo: DropDownOptions[] | string;
  expired: boolean;
  returnQty: number;
}

export const ManualReturnScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [showSearchCard, setShowSearchCard] = useState(false);

  const [data, setData] = useState<MockInterface[]>([]);

  // const columnConfig = UseTableConfigSelector('ManualReturn');
  const columnConfig = useAppSelector(
    getConfigByTableKey('customerManualReturn')
  );
  const searchKeyList = useAppSelector(getSearchKeyList);

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const handleSearchEnter = (type: 'batch' | 'product') => {
    const searchKeys = searchKeyList?.map((x) => x.toLowerCase());
    let temp = [];
    if (type === 'batch') {
      temp = MOCK_DATA.filter((x) =>
        x.batchNo.some((x) => searchKeys?.includes(x.toLowerCase()))
      );
    } else if (type === 'product') {
      temp = MOCK_DATA.filter((x) =>
        searchKeys?.includes(x.productSku.toLowerCase())
      );
    }
    temp = temp.map((item) => {
      return {
        id: item?.id,
        batchNo: item?.batchNo.map((x, i) => {
          return { id: i.toString(), mainText: x };
        }),
        product: { name: item?.productName, sku: item?.productSku },
        invoiceNo:
          _.isArray(item?.invoice) && !_.isEmpty(item?.invoice)
            ? item?.invoice.map((x, i) => {
                return { id: i.toString(), mainText: x };
              })
            : '',
        expired: item?.expired,
        expiryDate: item?.expiryDate.toISOString(),
        pts: item?.pts,
        returnQty: 0,
      };
    });
    temp = temp.filter((x) => !data.map((i) => i.id).includes(x.id));
    setData([...data, ...temp]);
    setShowSearchCard(true);
  };

  const handleChange = (txt: string, id: any, field: string) => {
    const temp = data.map((x) => {
      return x.id === id
        ? field === 'returnQty'
          ? { ...x, returnQty: !_.isNaN(Number(txt)) ? Number(txt) : 0 }
          : field === 'invoice'
          ? { ...x, invoiceNo: txt }
          : x
        : x;
    });
    setData(temp);
  };

  const renderSearchCard = (type: 'batch' | 'product') => {
    const searchKeys = searchKeyList?.map((x) => x.toLowerCase());
    let temp: string[] = [];
    if (type === 'batch') {
      MOCK_DATA.map(
        (x) => (temp = [...temp, ...x.batchNo.map((i) => i.toLowerCase())])
      );
    } else if (type === 'product') {
      temp = MOCK_DATA.map((x) => x.productSku);
    }
    const remainingKeys = searchKeys?.filter(
      (x) => !temp.includes(x.toLowerCase())
    );
    // dispatch(updateSearchKeyList([]));
    return (
      <View
        style={{
          backgroundColor: theme.table.linearGradient.primary,
          paddingHorizontal: 12,
          paddingVertical: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              color: theme.status.danger,
            }}
          >
            {`These ${
              type === 'batch' ? 'batches' : 'products'
            } are not found:`}
          </Text>
          {remainingKeys?.map((item: string) => (
            <Tag style={theme.searchKeyTags} label={item} />
          ))}
        </View>
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 12,
            color: theme.status.success,
          }}
          onPress={() => setShowSearchCard(false)}
        >
          Clear Results
        </Text>
      </View>
    );
  };

  const getRowDataMap = (data: MockInterface[]) => {
    return data.map((item) => {
      return {
        id: item?.id,
        batchNo: {
          list: item?.batchNo,
          selectedValue: item?.batchNo?.find((x) =>
            searchKeyList.includes(x.mainText.toLowerCase())
          ),
        },
        product: [
          item?.product?.name,
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: colors.steelBlue.color,
              textDecorationLine: 'underline',
              fontSize: 12,
            }}
          >
            {item?.product?.sku}
          </Text>,
        ],
        expiryDate: moment(item?.expiryDate).format('DD/MM/YYYY'),
        pts: getFormattedAmount(item?.pts / 100),
        invoiceNo: _.isArray(item?.invoiceNo)
          ? { list: item?.invoiceNo }
          : {
              default: item?.invoiceNo,
              handleChange: (text, id) => handleChange(text, id, 'invoice'),
              placeHolder: 'Enter invoice no.',
            },
        category: item?.expired ? (
          <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
        ) : (
          'Not Expired'
        ),
        returnQty: {
          default: item?.returnQty?.toString(),
          handleChange: (text, id) => handleChange(text, id, 'returnQty'),
        },
        delete: (
          <Image source={{ uri: SVGS.DeleteIcon, height: 24, width: 24 }} />
        ),
      };
    });
  };

  return (
    <View style={{ paddingHorizontal: 10, flex: 1, paddingBottom: 10 }}>
      <ReturnDetailsHeader
        status={'DRAFT'}
        isNew={true}
        isEmpty={true}
        isEdit={false}
        goBack={() => {
          dispatch(updateHeaderVisible(true));
          navigate(ROUTES.PRINCIPAL_RETURNS_SCREEN);
        }}
      />
      <ReturnDetailsSummary status={'draft'} />
      <LinearGradientCard
        cardStyle={{
          paddingVertical: 10,
          flex: 1,
          borderRadius: 4,
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            left={['search']}
            right={['filter', 'calendar']}
            search={{
              custom: (
                <CreateReturnSearch
                  handleSearch={handleSearchEnter}
                  renderSearchCard={renderSearchCard}
                  showSearchCard={showSearchCard}
                />
              ),
            }}
            filter={{ listInputItemOptions: [] }}
            calendar={{
              open: openCalender,
              setOpen: setOpenCalender,
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
            }}
          />
        </View>
        <View style={{ zIndex: -1 }}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.antiqueWhite.opacity40,
              height: 24,
            }}
          >
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 12,
                color: colors.milkChocolate.color,
                textAlign: 'center',
              }}
            >
              PTS and Values shown here are subject to change based on GST
              exemption, actual selling price and principal discretion. All
              values are exclusive of tax.
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <AllInclusiveTable columns={columns} data={getRowDataMap(data)} />
            {_.isEmpty(data) ? (
              <EmptyView
                image={SVGS.NoSearchResults}
                header={'Search with batch number and add to Return'}
                subHeader={' '}
              />
            ) : null}
          </View>
        </View>
      </LinearGradientCard>
    </View>
  );
};
