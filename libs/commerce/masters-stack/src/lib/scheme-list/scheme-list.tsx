import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AllInclusiveTable,
  SchemeTypes,
  ColumnConfig,
  ColumnKey,
  KeyboardItemMetaData,
  scrollToItem,
} from '@zonofi/shared';
import {
  Scheme,
  useAppSelector,
  POLineData,
  getSearchActive,
  dispatch,
  updateSearchActive,
  updateActiveKeyboardHandler,
  getActiveManualPOOrderLines,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { useGetLoggedInUserType, useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import moment from 'moment';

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
      keyboardAddToCart: false,
      keyboardEditQty: false,
      keyboardDelete: false,
      keyboardCallback: () => {},
      keyboardListIndex: -1,
      itemIndex: -1,
    });
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const isSearchActive = useAppSelector(getSearchActive);
  const loggedInUserType = useGetLoggedInUserType();

  const handleKeyDown = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardListIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardListIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardListIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardListIndex: newCurrentIndex,
              keyboardEditQty: false,
              keyboardAddToCart: false,
              keyboardDelete: false,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardListIndex + 1,
          (schemes?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardListIndex: newCurrentIndex,
            keyboardEditQty: false,
            keyboardAddToCart: false,
            keyboardDelete: false,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAddToCart: true,
            keyboardEditQty: true,
            keyboardDelete: false,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAddToCart: false,
            keyboardEditQty: false,
            keyboardDelete: true,
          };
        });
      } else if (event.altKey && event.key === 's') {
        dispatch(updateSearchActive(true));
      }
    }
  };

  useEffect(() => {
    if (!isSearchActive && loggedInUserType !== 'principal') {
      dispatch(updateActiveKeyboardHandler(handleKeyDown));
    }
  }, [schemes, keyboardItemMetaData, isSearchActive]);

  const keyboardCallback = (keyCombination: string, itemIndex: number) => {
    setKeyboardItemMetaData((prevState) => {
      let newObj = prevState;
      if (keyCombination === 'escape' || keyCombination === 'delete') {
        newObj.keyboardEditQty = false;
        newObj.keyboardAddToCart = false;
      } else if (keyCombination === 'click') {
        newObj.keyboardEditQty = true;
        newObj.keyboardAddToCart = false;
        newObj.keyboardListIndex = itemIndex;
      }
      return newObj;
    });
    scrollToItem(
      containerRef,
      listItemRefs,
      keyboardItemMetaData.keyboardListIndex
    );
  };

  useEffect(() => {
    setKeyboardItemMetaData((prevState) => {
      return {
        ...prevState,
        keyboardCallback: keyboardCallback,
        keyboardListIndex: 0,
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
            <TouchableOpacity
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
                      : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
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
      currentActiveIndex: keyboardItemMetaData.keyboardListIndex,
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
