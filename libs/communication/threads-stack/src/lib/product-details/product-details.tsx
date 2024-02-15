import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  CreateOrderResponse,
  EditLineData,
  LineData,
  UpdatedLine,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
  useUpdateOrderByCfaMutation,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { LoadingSpinner, OrderStatusEnum, colors } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { EditProductCard } from './edit-product-card';
import { ProductSearchCard } from './product-search-card';
import { ViewProductCard } from './view-product-card';

interface ProductDetails {
  orderData: CreateOrderResponse;
  orderId: number;
  customerId: string;
  getOrder: () => void;
}

const getEditableMappedData = (orderlines: LineData[]): EditLineData[] => {
  return orderlines.map((line) => ({
    sequence: line?.sequence,
    skuCode: line?.productVariant?.sku,
    uploadedProductName: line?.uploadedProductName,
    productTitle: {
      text: line?.productVariant?.translations[0]?.name,
      promotionId: line?.promotionIds?.length
        ? Number(line?.promotionIds[0])
        : 0,
    },
    pts: Number(line?.unitPrice),
    uploadedQty: line?.uploadedQty,
    multiMapping: line?.isMultiMappingAvailable?.toString(),
    orderedAmt: Number(line?.proratedLinePriceWithTax),
    productVariantId: line?.productVariant?.id,
    id: line?.id,
    newQty: line?.quantity,
    orderLineId: line?.id,
    poFileLineId: line?.poFileLineId,
    isEdited: false,
    divisionId: line?.divisionId,
    divisionName: line?.divisionName,
    minOrderQty: line?.minOrderQty || 1,
    unitPrice: Number(line?.unitPrice),
    unitPriceWithTax: Number(line?.unitPriceWithTax),
    remapped: false,
    deleted: false,
    moqError: false,
  }));
};

/*
 * @param {F} fn - The function to debounce.
 * @param {number} t - The number of milliseconds to delay.
 * @return {F} - The debounced version of the input function.
 */
function debounce<F extends (...args: any[]) => void>(fn: F, t: number): F {
  let timer: ReturnType<typeof setTimeout>;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), t);
  } as F;
}

export const ProductDetails: React.FC<ProductDetails> = ({
  orderData,
  orderId,
  customerId,
  getOrder,
}) => {
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = useGetLoggedInUserType();
  const [editableData, setEditableData] = React.useState<EditLineData[]>([]);
  const [editSearchValue, setEditSearchValue] = React.useState('');
  const [viewSearchValue, setViewSearchValue] = React.useState('');
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const [productSearch, productSearchResponse] =
    useGetCfaProductsListMutation();
  const [isEdit, setIsEdit] = React.useState(false);
  const inputValue = React.useMemo(
    () => (isEdit ? editSearchValue : viewSearchValue),
    [isEdit, editSearchValue, viewSearchValue]
  );

  const filteredOrderLines = React.useMemo(
    () =>
      orderData?.lines?.filter(
        (line) =>
          line?.productVariant?.translations?.[0]?.name
            ?.toLocaleLowerCase()
            ?.includes(viewSearchValue.toLocaleLowerCase()) ||
          line?.productVariant?.sku
            ?.toLocaleLowerCase()
            ?.includes(viewSearchValue.toLocaleLowerCase())
      ),
    [viewSearchValue, orderData?.lines]
  );

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData
  ) => {
    const selectedLineIndex = editableData?.findIndex(
      (line) => line?.productVariantId === productVariantId
    );
    switch (actionType) {
      case 'addLine':
        setEditableData((prevState) => {
          return [updatedLineData, ...prevState];
        });
        break;
      case 'updateLine':
        if (selectedLineIndex !== -1) {
          const newEditableData = [...editableData];
          newEditableData[selectedLineIndex] = {
            ...updatedLineData,
          };
          setEditableData(newEditableData);
        }
        break;
      case 'deleteLine':
        setEditableData((prevState) => {
          return prevState?.map((data) =>
            data?.productVariantId === productVariantId
              ? {
                  ...data,
                  isEdited: true,
                  deleted: true,
                }
              : data
          );
        });
        break;
      case 'errorLine':
        setEditableData(
          editableData?.map((data) => {
            if (data?.productVariantId === productVariantId) {
              return { ...data, moqError: updatedLineData.moqError };
            } else {
              return data;
            }
          })
        );
        break;
      default:
        return;
    }
  };

  const onSaveChanges = () => {
    setIsEdit(false);
    const newLines = [...editableData];

    const updatedLines: UpdatedLine[] = [];

    newLines
      ?.filter((item) => item?.isEdited)
      ?.forEach((line) => {
        const lineData = {
          productVariantId: line?.productVariantId,
          poFileLineId: line?.poFileLineId,
          quantity: line?.deleted ? '0' : line?.newQty?.toString() ?? '0',
        };
        updatedLines?.push(lineData);
      });

    editOrder({
      workspaceId: workspaceId,
      body: {
        orderId: orderId?.toString(),
        customerId: customerId,
        lines: updatedLines,
      },
    });
  };

  const getProductSearch = (searchKey: string) => {
    productSearch({
      workspaceId: isEmpty(selectedPrincipal?.principalWorkspaceId)
        ? workspaceId
        : selectedPrincipal?.principalWorkspaceId ?? '',
      params: {
        customerId: customerId,
        pageSize: 20,
      },
      body: {
        customerId: customerId,
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCfas: true,
      },
    });
  };

  const onSearchHandler = debounce(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isEdit) {
        setEditSearchValue(e.target.value);
      } else {
        setViewSearchValue(e.target.value);
      }
    },
    isEdit ? 500 : 0
  );

  const editModeActions = () => {
    return (
      <div
        style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            color: colors.steelBlue.color,
            cursor: 'pointer',
          }}
          onClick={onSaveChanges}
        >
          <Icon
            color={colors.steelBlue.color}
            type="antdesign"
            name="check"
            size={22}
          />
        </div>
        <div
          style={{
            color: colors.gray.primary,
            cursor: 'pointer',
          }}
          onClick={() => {
            setIsEdit(false);
          }}
        >
          <Icon
            color={colors.gray.primary}
            type="antdesign"
            name="close"
            size={22}
          />
        </div>
      </div>
    );
  };

  const viewModeActions = () => (
    <div
      style={{
        color: colors.gray.primary,
        cursor: 'pointer',
      }}
      onClick={() => {
        setIsEdit(true);
      }}
    >
      <COMMS_SVGS.EditIcon />
    </div>
  );

  React.useEffect(() => {
    setEditableData(getEditableMappedData(orderData?.lines ?? []));
  }, [orderData?.lines]);

  React.useEffect(() => {
    if (editOrderResponse.isSuccess) {
      getOrder();
    }
  }, [editOrderResponse]);
  React.useEffect(() => {
    getProductSearch(editSearchValue);
  }, [editSearchValue]);

  React.useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.value = '';
    }
    if (isEdit) {
      setEditSearchValue('');
    } else {
      setViewSearchValue('');
    }
  }, [isEdit]);

  return (
    <main className="product-details-container">
      <section className="search-section">
        <input
          type="text"
          name="product search"
          onChange={onSearchHandler}
          placeholder="Search SKU, product name"
          autoComplete="off"
          ref={searchInputRef}
        />
        {loggedInUserType !== 'distributor' &&
          orderData?.status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER &&
          (isEdit ? editModeActions() : viewModeActions())}
      </section>
      <section className="product-card">
        {editOrderResponse.isLoading ? (
          <LoadingSpinner />
        ) : isEdit ? (
          editableData
            ?.filter((editline) => !editline.deleted)
            .map((editline, index) => (
              <EditProductCard
                key={index}
                editline={editline}
                updateEditableData={updateEditableData}
              />
            ))
        ) : (
          filteredOrderLines?.map((orderline, index) => (
            <ViewProductCard key={index} orderline={orderline} />
          ))
        )}
      </section>
      {isEdit &&
        editSearchValue &&
        !isEmpty(productSearchResponse.data?.products) && (
          <ProductSearchCard
            productData={productSearchResponse.data?.products ?? []}
            updateEditableData={updateEditableData}
            editlines={editableData}
            customerId={customerId}
          />
        )}
      {editSearchValue && productSearchResponse.isLoading && (
        <div className="product-search-card">
          <LoadingSpinner />
        </div>
      )}
    </main>
  );
};
