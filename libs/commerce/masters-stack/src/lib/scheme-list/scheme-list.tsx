import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AllInclusiveTable,
  SchemeTypes,
  ColumnConfig,
  ColumnKey,
  KeyboardItemMetaData,
  scrollToItem,
  KeyboardAction,
  CustomerSchemesColumnKey,
  SHARED_SVGS,
} from '@zonofi/shared';
import {
  Scheme,
  useAppSelector,
  POLineData,
  getSearchActive,
  dispatch,
  updateSearchActive,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import moment from 'moment';
import { ProtectedTouchableOpacity } from '@zonofi/seller-design-system';

interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  selectedRows: any[];
  setSortDirection: (value: string) => void;
  isFilterSelected: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate?: (id: number) => void;
}

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  onOpenDrawer,
  setSelectedIds,
  setSelectedId,
  selectedIds,
  setSelectedRows,
  handleNavigate,
  selectedRows,
}) => {
  const [keyboardItemMetaData, setKeyboardItemMetaData] =
    useState<KeyboardItemMetaData>({
      keyboardAction: KeyboardAction.null,
      keyboardCallback: () => {},
      keyboardActiveIndex: -1,
      itemIndex: -1,
    });
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const isSearchActive = useAppSelector(getSearchActive);
  const loggedInUserType = useGetLoggedInUserType();
  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);

  const handleKeyDown = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardActiveIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardActiveIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: newCurrentIndex,
              keyboardAction: KeyboardAction.null,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardActiveIndex + 1,
          (schemes?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardActiveIndex: newCurrentIndex,
            keyboardAction: KeyboardAction.null,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Enter,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Delete,
          };
        });
      }
    }
  };

  useEffect(() => {
    if (!isSearchActive && loggedInUserType !== 'principal') {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [schemes, keyboardItemMetaData, isSearchActive]);

  const keyboardCallback = (keyCombination: string, itemIndex: number) => {
    if (keyCombination === 'escape' || keyCombination === 'delete') {
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardAction: KeyboardAction.null,
        };
      });
    }
    scrollToItem(
      containerRef,
      listItemRefs,
      keyboardItemMetaData.keyboardActiveIndex
    );
  };

  useEffect(() => {
    setKeyboardItemMetaData((prevState) => {
      return {
        ...prevState,
        keyboardCallback: keyboardCallback,
        keyboardActiveIndex: 0,
      };
    });
  }, []);

  const getSvgComponent = (icon: string) => {
    return (
      <img
        alt={icon}
        src={icon}
        style={{
          marginLeft: '5px',
          alignSelf: 'center',
          width: 20,
          height: 20,
        }}
      />
    );
  };

  const getRowCellDataMap = (schemes: Scheme[]) => {
    const newSchemes = schemes?.filter((x) => x?.promotionType !== null);
    return newSchemes.map((item, index) => {
      const promotionType = item.promotionType;
      const isBuyXGetY =
        promotionType === SchemeTypes.BUYXGETY ||
        promotionType === 'buy_x_get_y';
      const isProductDiscount =
        promotionType === 'product_discount' ||
        promotionType === SchemeTypes.PRODUCTDISCOUNT;

      return {
        id: item?.id,
        schemeCode: item?.id,
        customerSchemeCode: {
          title: item?.id,
          image: (
            <ProtectedTouchableOpacity
              permissions={['order_write']}
              onPress={() => {
                if (item?.productInCart === 0) {
                  if (selectedIds?.includes(item?.id)) {
                    setSelectedIds(selectedIds.filter((x) => x !== item?.id));
                    setSelectedRows(selectedIds.filter((x) => x !== item?.id));
                  } else {
                    setSelectedIds([...selectedIds, item?.id]);
                    setSelectedRows([...selectedRows, item]);
                  }
                }
              }}
              disabled={item?.productInCart !== 0}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri:
                    item?.productInCart === 0
                      ? selectedIds?.includes(item?.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                      : SHARED_SVGS.ChechBoxGreySVG,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </ProtectedTouchableOpacity>
          ),
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(Number(item?.id));
          },
        },
        status: getToolTipMap(item),
        skuCode: isBuyXGetY ? item.skusX : isProductDiscount ? item.sku : '-',
        schemeTitle: item?.title,
        schemeType: {
          title: isBuyXGetY ? 'FreeProduct' : 'Offer',
          image: isBuyXGetY
            ? getSvgComponent(SVGS.Free)
            : isProductDiscount
            ? getSvgComponent(SVGS.offer)
            : null,
        },
        pts: item.pts ? `₹${(Number(item.pts) / 100 ?? 0).toFixed(2)}` : '-',
        minQty: item?.minimumQty,
        freeQty: isBuyXGetY ? item.qtyY : '-',
        discount: isBuyXGetY
          ? '-'
          : item.discountPercentage
          ? `${item.discountPercentage}%`
          : '-',
        addToCart: {
          keyboardItemMetaData: { ...keyboardItemMetaData, itemIndex: index },
          enabled: !moment(item.endsAt).isBefore(moment()),
          id: Number(
            JSON.parse(
              isBuyXGetY
                ? item.variantIdsX ?? '[0]'
                : item.productVariantIds ?? '[0]'
            )[0]
          ),
          baseUom: item.baseUom ? item.baseUom : '-',
          minOrderQty: isBuyXGetY
            ? Number(item.qtyXFrom)
            : item.minimumQty ?? 1,
          maxOrderQty: isBuyXGetY
            ? Number(item.qtyXTo)
            : item.maximumQty ?? 100,
          packSize: item?.packSize ?? '1',
        },
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === schemes?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = schemes
        ?.filter((x: any) => x?.productInCart === 0 && x?.id)
        ?.map((x: any) => x?.id);
      const tempRow = schemes?.filter(
        (x: any) => x?.productInCart === 0 && x?.id
      );
      if (selectedIds?.length !== 0) {
        setSelectedIds([]);
        setSelectedRows([]);
      } else {
        setSelectedIds(temp);
        setSelectedRows(tempRow);
      }
    },
  };

  // if (!isUserPermittedToCreateOrder) {
  //   const newColumnConfigKeyValue: ColumnConfig = {
  //     ...columnConfig.customerSchemeCode,
  //     isCheckboxField: false,
  //   };
  //   const columnKey: CustomerSchemesColumnKey = 'customerSchemeCode';
  //   columnConfig[columnKey] = newColumnConfigKeyValue;
  // }

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    onOpenDrawer,
    checkboxData
  );

  const tableParams = useMemo(() => {
    if (loggedInUserType === 'principal') {
      return {
        containerRef: null,
        currentActiveIndex: -1,
        listItemRefs: undefined,
      };
    }
    return {
      containerRef: containerRef,
      currentActiveIndex: keyboardItemMetaData.keyboardActiveIndex,
      listItemRefs: listItemRefs,
    };
  }, [containerRef, keyboardItemMetaData, listItemRefs, loggedInUserType]);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(schemes) ?? []}
      containerRef={tableParams.containerRef}
      currentActiveIndex={tableParams.currentActiveIndex}
      listItemRefs={tableParams.listItemRefs}
      wrapperClassName="fixActionColumn"
    />
  );
};

export const getToolTipMap = (scheme: Scheme) => {
  const startMoment = moment.utc(scheme?.startsAt);
  const endMoment = moment.utc(scheme?.endsAt);
  const isComingSoon = startMoment.isAfter(moment());
  const isExpired = endMoment.isBefore(moment());

  const text = isComingSoon ? 'COMING SOON' : isExpired ? 'EXPIRED' : 'ACTIVE';
  const color = isComingSoon ? '#4481B4' : isExpired ? '#e6564c' : '#4f9e52';
  const image = isComingSoon
    ? SVGS.CommingSoon
    : isExpired
    ? SVGS.Expired
    : SVGS.Active;
  const bgColor = isComingSoon ? '#99c9f0' : isExpired ? '#F2c9c7' : '#Dffffb';
  const title = isComingSoon
    ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
    : isExpired
    ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
    : `${startMoment?.format('Do MMMM')} - ${endMoment?.format(
        'Do MMMM YYYY'
      )}`;

  return {
    text,
    color,
    image,
    bgColor,
    title,
  };
};

export default SchemesList;
