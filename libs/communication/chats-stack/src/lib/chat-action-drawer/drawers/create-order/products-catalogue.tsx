import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useEffect, useMemo } from 'react';
import { ProductCatelougeCongfig } from './config/product-catelouge';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  dispatch,
  getCurrentChannel,
  getPaginationKey,
  getSearchKey,
  getWorkspaceId,
  Product,
  updatePaginationKey,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import { CustomHeader } from '@zonofi/seller-design-system';

const ProductsCatelouge = () => {
  const [pageNo, setPageNo] = React.useState(1);
  const [selectedOption, setSelectedOption] = React.useState<string[]>([]);
  const [productListData, setProductListData] = React.useState<Product[]>([]);
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = React.useState(pagination);
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const selectedInCurrentPage = useMemo(() => {
    let res = 0;
    let selectedCount = 0;
    productsListAPIResponse?.data?.products?.forEach((product) => {
      selectedOption?.forEach((selProduct) => {
        if (product?.productVariants?.[0]?.id.toString() === selProduct) {
          selectedCount += 1;
        }
      });
    });
    if (selectedCount === productsListAPIResponse?.data?.products?.length) {
      res = 1;
    } else if (
      selectedCount !== 0 &&
      selectedCount < (productsListAPIResponse?.data?.products?.length || 0)
    ) {
      res = 2;
    }
    return res;
  }, [productsListAPIResponse, selectedOption]);

  const checkboxData = {
    checkboxIcon:
      selectedInCurrentPage === 0
        ? SHARED_SVGS.UncheckedBox
        : selectedInCurrentPage === 1
        ? SHARED_SVGS.CheckBoxZonoBlue
        : SHARED_SVGS.Neutral,
    handleCheckboxClick: () => {
      if (selectedInCurrentPage === 0) {
        const data = [];
        for (let i = 0; i < productListData.length; i++) {
          data.push(productListData[i].productVariants[0].id.toString());
        }
        setSelectedOption([...selectedOption, ...data]);
      } else {
        const filteredOptions = selectedOption?.filter((selProduct) => {
          let res = true;
          productsListAPIResponse?.data?.products?.forEach((product) => {
            if (product?.productVariants?.[0]?.id.toString() === selProduct) {
              res = false;
            }
          });
          return res;
        });
        setSelectedOption([...filteredOptions]);
      }
    },
  };

  const columns = useReactTableCell(
    ProductCatelougeCongfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );

  const onCheckUnCheck = (id: string) => {
    let data = [...selectedOption];
    if (data.includes(id)) {
      data = data.filter((item) => item !== id);
    } else {
      data.push(id);
    }
    setSelectedOption(data);
  };

  const getString = (text: string) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#1D1D22',
        }}
      >
        {text}
      </span>
    );
  };

  const getColumnData = () => {
    const data = [];
    for (let i = 0; i < productListData.length; i++) {
      data.push({
        skuCode: {
          title: getString(productListData[i].productVariants[0].sku),
          image: (
            <img
              alt="img"
              src={
                selectedOption.includes(
                  productListData[i].productVariants[0].id.toString()
                )
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.UncheckedBox
              }
              style={{ marginRight: '20px', marginLeft: '5px' }}
              onClick={() =>
                onCheckUnCheck(
                  productListData[i].productVariants[0].id.toString()
                )
              }
            />
          ),
          isHyperLink: false,
        },
        productTitle: getString(productListData[i].productVariants[0].name),
        moq: getString(
          productListData[i].productVariants[0].minOrderQty.toString()
        ),
        margin: getString(productListData[i].productVariants[0].margin),
        tax: getString(
          `${productListData[i].productVariants[0].taxCategory.name}%`
        ),
        price: getString(
          getFormattedAmount(
            Number(productListData[i].productVariants[0].PTR ?? 0) / 100
          )
        ),
      });
    }

    return data;
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  useEffect(() => {
    productsListAPI({
      workspaceId: workspaceId,
      body: {
        searchKey: searchKey,
        customerId: currentChannel.customerId || '',
      },
      params: {
        customerId: currentChannel.customerId || '',
        pageNo: searchKey?.length ? 1 : pageNo,
        pageSize: pageSize,
      },
    });
  }, [currentChannel.customerId, pageNo, pageSize, workspaceId, searchKey]);

  useEffect(() => {
    if (productsListAPIResponse.isSuccess) {
      setProductListData(productsListAPIResponse.data.products);
    }
  }, [productsListAPIResponse]);
  return (
    <div
      className="create-order-upload"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        paddingBottom: '0px',
      }}
    >
      <CustomHeader
        customHeight={40}
        left={['heading']}
        right={['search', 'pagination', 'other']}
        heading={{ text: 'Find products from catalogue', fontSize: 16 }}
        subHeading={{
          text: 'Select products and create the order.',
          fontSize: 12,
          textColor: '#676769',
        }}
        pagination={{
          startRecord: productsListAPIResponse?.data?.startRecord ?? 0,
          endRecord: productsListAPIResponse?.data?.endRecord ?? 0,
          totalRecords: productsListAPIResponse.data?.total ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (productsListAPIResponse?.data?.total || 0) / (pageSize || 0)
          ),
          setPageSize: onSelectPage,
          pageSize: pageSize,
        }}
        search={{
          handleKeyEnter: () => {},
          placeholderText: 'Search with invoice number',
        }}
        extraJSXElements={[<img alt="img" src={SHARED_SVGS.CheveronDown} />]}
      />
      <div style={{ margin: '14px -20px', overflow: 'auto' }}>
        {productsListAPIResponse.isLoading ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <AllInclusiveTable columns={columns} data={getColumnData() || []} />
        )}
      </div>
      {selectedOption.length !== 0 && (
        <div className="create-order-footer">
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#1D1D22',
              alignSelf: 'center',
            }}
          >
            {`${selectedOption.length} products selected`}
          </span>
          <button className="create-order-button">Create Order</button>
        </div>
      )}
    </div>
  );
};

export default ProductsCatelouge;
