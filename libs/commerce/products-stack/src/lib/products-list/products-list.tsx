import React, { useEffect, useState } from 'react';
import { SVGS } from '../../../../Assets';
import ProductTable from './products-table';
import Popup from 'reactjs-popup';
import { useLazyGetProductsListQuery } from '@zonofi/seller-rtk-store';

const data = [
  {
    id: '834AE36441',
    sku: '834AE36441',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'DZ' },
    isSelected: false,
  },
  {
    id: '834AE36442',
    sku: '834AE36442',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36443',
    sku: '834AE36443',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'DZ' },
    isSelected: false,
  },
  {
    id: '834AE36444',
    sku: '834AE36444',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36445',
    sku: '834AE36445',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36446',
    sku: '834AE36446',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36447',
    sku: '834AE36447',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36448',
    sku: '834AE36448',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36449',
    sku: '834AE364429',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
];

const ProductsList = () => {
  const [fetch, response, isSuccess] = useLazyGetProductsListQuery();
  useEffect(() => {
    fetch({ workspaceId: '' });
  }, []);

  const [productList, setProductList] = useState(data);

  const updateSelection = (id: string) => {
    setProductList(
      productList.map((product) =>
        product.id === id
          ? { ...product, isSelected: !product.isSelected }
          : product
      )
    );
  };
  const tableHeader = (headerText: string) => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          textAlign: 'left',
          marginLeft:
            headerText === 'UOM Conversion'
              ? '-4vw'
              : headerText === 'Quantity'
              ? '-5vw'
              : headerText === 'Value'
              ? '-5vw'
              : '0px',
          width:
            headerText === 'Title'
              ? '25vw'
              : headerText === 'UOM Conversion'
              ? '6vw'
              : headerText === 'Quantity'
              ? '10vw'
              : '',
        }}
      >
        <span
          style={{
            textAlign: 'left',
            fontSize: '12px',
            color: '#9295a5',
            fontFamily: 'Fira Sans',
            paddingLeft: headerText === 'Price' ? '6px' : '',
          }}
        >
          {headerText}
          {headerText === 'Value' && ' (₹)'}
        </span>
      </div>
    );
  };
  const columns = [
    {
      id: 'sku',
      Header: () => {
        return tableHeader('SKU');
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              flexDirection: 'row',
              display: 'flex',
            }}
          >
            <img
              onClick={() => {
                updateSelection(data?.id);
              }}
              src={data?.isSelected ? SVGS.CheckBoxGreen : SVGS.CheckBox}
            />
            <div
              style={{
                textAlign: 'left',
                fontSize: '14px',
                fontFamily: 'Fira Sans',
                marginLeft: '20px',
              }}
            >
              {data.sku}
            </div>
          </div>
        );
      },
    },
    {
      id: 'Title',
      Header: () => {
        return tableHeader('Title');
      },
      accessor: (data: any) => {
        return (
          <div>
            <div
              style={{
                textAlign: 'left',
                fontSize: '14px',
                fontFamily: 'Fira Sans',
                width: '25vw',
                // marginRight: "20px",
                flexDirection: 'row',
                display: 'flex',
              }}
            >
              <p
                style={{
                  textOverflow: 'ellipsis',
                  margin: 0,
                  overflow: 'hidden',
                  maxWidth: '250px',
                  whiteSpace: 'nowrap',
                }}
              >
                {data.skuName}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      id: 'Price',
      Header: () => {
        return tableHeader('Price');
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              marginLeft: '5px',
              fontFamily: 'Fira Sans',
            }}
          >
            <sup>₹</sup>
            {data?.unitPrice
              ?.toString()
              .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')}
          </div>
        );
      },
    },
    {
      id: 'Quantity',
      Header: () => {
        return tableHeader('Quantity');
      },
      accessor: (data: any) => {
        return (
          <div>
            <div
              style={{
                flexDirection: 'row',
                display: 'flex',
                alignItems: 'center',
                width: '10vw',
                marginLeft: '-5vw',
                justifyContent: 'flex-start',
              }}
            >
              <div className="editInputBox">
                <input
                  style={{
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderColor: data?.isSelected ? '#64E6BA' : '#9295A580',
                    borderRadius: 4,
                    width: 47,
                    height: 35,
                    fontSize: 14,
                    padding: 3,
                    color: '#ffffff',
                    marginRight: 4,
                    textAlign: 'center',
                    backgroundColor: '#1A1A21',
                    alignSelf: 'center',
                    fontFamily: 'Fira Sans',
                    outline: 'none',
                  }}
                  value={data?.quantity}
                  onChange={(e) => {}}
                  onClick={() => {}}
                  onFocus={() => {}}
                />
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  color: '#9295a5',
                  fontFamily: 'Fira Sans',
                }}
              >
                {data?.orderLineMetaData?.uom}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'UOM',
      Header: () => {
        return tableHeader('UOM Conversion');
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              fontFamily: 'Fira Sans',
              width: '6vw',
              marginLeft: '-3vw',
            }}
          >
            {data?.uomConversion}
          </div>
        );
      },
    },
    {
      id: 'value',
      Header: () => {
        return tableHeader('Value');
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              flexDirection: 'row',
              display: 'flex',
              justifyContent: 'space-between',
              marginLeft: '-5vw',
            }}
          >
            <div
              style={{
                textAlign: 'left',
                fontSize: '14px',
                fontFamily: 'Fira Sans',
              }}
            >
              <sup>₹</sup>
              {data?.discountedLinePriceWithTax
                ?.toString()
                .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')}
            </div>
            <Popup
              trigger={
                <img
                  src={SVGS.DownloadCircle}
                  style={{
                    cursor: 'pointer',
                    zIndex: 9999,
                    marginRight: '30px',
                  }}
                />
              }
              position={'bottom right'}
              on={'click'}
              closeOnDocumentClick
              contentStyle={{ zIndex: 99999 }}
            >
              <div
                style={{
                  backgroundColor: '#21222B',
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 520,
                  height: 120,
                  padding: 10,
                  boxShadow: '0px 0px 10px #00000040',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: '#2D2F39',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 480,
                    height: 80,
                    padding: 20,
                  }}
                >
                  <div
                    style={{
                      textAlign: 'center',
                      fontSize: '12px',
                      lineHeight: '18px',
                      fontFamily: 'Fira Sans',
                      fontWeight: 'bold',
                      color: '#A39B36',
                    }}
                  >
                    Get 4 quantity free with 50
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '40%',
                        height: '100%',
                        display: 'flex',
                      }}
                    >
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: '#A1A3B4',
                        }}
                      >
                        Average Sales
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: '#FFFFFF',
                        }}
                      >
                        10
                      </span>
                    </div>
                    <div
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '40%',
                        height: '100%',
                        display: 'flex',
                      }}
                    >
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: '#A1A3B4',
                        }}
                      >
                        Closing Stock
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: '#FFFFFF',
                        }}
                      >
                        50
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </div>
        );
      },
    },
  ];
  return <ProductTable data={productList} columns={columns} padding={16} />;
};

export default ProductsList;
