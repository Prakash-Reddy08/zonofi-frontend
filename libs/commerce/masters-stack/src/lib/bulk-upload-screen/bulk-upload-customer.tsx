import { SVGS } from '@zonofi/commerce-design-system';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useNavigate } from 'react-router-dom';

interface BulkCustomerProps {
  convertedData: any;
  fileName: string;
}

export const BulkUploadCustomer: React.FC<BulkCustomerProps> = ({
  convertedData,
  fileName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [sortBy, setSortBy] = useState('');
  const searchText = useAppSelector(getSearchKey);

  const [pageNo, setPageNo] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [editableData, setEditableData] = useState<any>([]);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);
  const [sortDirection, setSortDirection] = useState('ASC');

  const columnConfig = useAppSelector(
    getConfigByTableKey('bulkCustomerUpload')
  );

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleNavigate = () => {
    // navigate(-1);
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    return <></>;
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item: any, index: any) => {
      return {
        customerName: {
          companyName: item?.companyName,
          profilePic: item?.profilePic,
          status: '',
          textOverflowLimit: 40,
          isHyperLink: false,
          swapIcon: true,
        },
        customerCode: item?.distributorCode,
        customerPhone: item?.telephone,
        emailId: item?.email,
        gstNumber: item?.gstin,
        cstNumber: item?.CSTNumber,
        dlNumber: item?.dlNumber,
        dlExpiry: item?.dlExpiry,
        distributorChannel: item?.distributorChannel,
        cfa: '',
        shippingAddress1: item?.shippingAddress1,
        shippingAddress2: item?.shippingAddress2,
        companyName: item?.companyName,
        physicalAddress1: item?.address1,
        physicalAddress2: item?.address2,
        postalCode: item?.postalCode,
        stateCode: item?.stateCode,
        countryCode: item?.countryCode,
        cityName: item?.cityName,
        companyCode: item?.companyCode,
        mobileNumber: item?.phone,
        alternativeMobile: item?.phone2,
        // actionLocking: checkSwitch(item),
        // actionEdit: editIcon(item),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  useEffect(() => {
    setEditableData(convertedData);
  }, [convertedData]);

  return (
    <>
      <View
        style={{
          paddingVertical: 5,
          paddingHorizontal: 12,
          backgroundColor: '#FFFFFF',
        }}
      >
        <CustomHeader
          left={['heading', 'other']}
          right={['search', 'filter', 'break', 'pagination']}
          heading={{
            text: `Imported ${editableData?.length} ${screen}`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [],
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: searchData ?? [],
            showSearchCard: showSearchCard,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(editableData ?? []) ?? []}
        wrapperClassName="fixActionColumn"
      />
      <View style={{ marginTop: 15, alignSelf: 'flex-end' }}>
        <Button
          variant={'gradient'}
          text={`Upload ${editableData?.length} ${screen}`}
          onPress={() => {}}
          disabled={editableData?.length === 0}
          outerStyle={{ width: 150 }}
          gradientColors={
            editableData?.length === 0
              ? [colors.grey.color, colors.grey.color]
              : Object?.values(theme.gradientButton)
          }
          plainColor={theme.disabledButton.background}
          textStyle={[
            theme.fontConfig.bold,
            {
              textAlign: 'center',
              color: colors.white.color,
            },
          ]}
        />
      </View>
    </>
  );
};
