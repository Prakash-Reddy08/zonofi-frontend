import React, { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import {
  AllInclusiveTable,
  SchemeTypes,
  ColumnConfig,
  ColumnKey,
  KeyboardItemMetaData,
  useKeyPress,
  scrollToItem,
} from '@zonofi/shared';
import {
  Scheme,
  useAppSelector,
  getActivePOOrderLines,
  POLineData,
  getSearchActive,
  dispatch,
  updateSearchActive,
  updateActiveKeyboardHandler,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'react-native';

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
  handleNavigate: (id: number) => void;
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
  const orderLines = useAppSelector(getActivePOOrderLines);
  const [keyboardItemMetaData, setSearchItemMetaData] = useState<
    KeyboardItemMetaData[]
  >([]);
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const [currentActiveIndex, setCurrentActiveIndex] = useState(0);
  const isSearchActive = useAppSelector(getSearchActive);

  const handleKeyDown = (event: KeyboardEvent) => {
    // Schemes list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = currentActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (currentActiveIndex !== 0) {
          newCurrentIndex = Math.max(currentActiveIndex - 1, 0);
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[newCurrentIndex].keyboardEditQty = true;
          }
          setSearchItemMetaData(tempArr);
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          currentActiveIndex + 1,
          (schemes?.length ?? 0) - 1
        );
        const tempArr = keyboardItemMetaData?.slice();
        if (tempArr) {
          tempArr[newCurrentIndex].keyboardEditQty = true;
        }
        setSearchItemMetaData(tempArr);
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        const tempArr = keyboardItemMetaData?.slice();
        if (tempArr) {
          tempArr[currentActiveIndex].keyboardAddToCart = true;
        }
        setSearchItemMetaData(tempArr);
      } else if (event.altKey && event.key === 's') {
        dispatch(updateSearchActive(true));
      }
      setCurrentActiveIndex(newCurrentIndex);
    }
  };

  useEffect(() => {
    dispatch(updateActiveKeyboardHandler(handleKeyDown));
  }, [schemes, keyboardItemMetaData, currentActiveIndex]);

  const keyboardCallback = (selectedIndex: number, keyCombination?: string) => {
    setSearchItemMetaData((prevState) => {
      const tempArr = prevState;
      let newCurrentIndex = selectedIndex;
      if (keyCombination === 'tab') {
        newCurrentIndex = Math.min(
          selectedIndex + 1,
          (schemes?.length ?? 0) - 1
        );
        tempArr[selectedIndex].keyboardEditQty = false;
        tempArr[newCurrentIndex].keyboardEditQty = true;
      } else if (keyCombination === 'shiftTab') {
        newCurrentIndex = Math.max(selectedIndex - 1, 0);
        tempArr[selectedIndex].keyboardEditQty = false;
        tempArr[newCurrentIndex].keyboardEditQty = true;
      } else if (keyCombination === 'delete') {
        tempArr[newCurrentIndex].keyboardAddToCart = false;
      } else if (keyCombination === 'escape' || keyCombination === 'blur') {
        tempArr[newCurrentIndex].keyboardEditQty = false;
      } else if (keyCombination === 'click') {
        tempArr[newCurrentIndex].keyboardEditQty = true;
      }
      scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      setCurrentActiveIndex(newCurrentIndex);
      return tempArr;
    });
  };

  useEffect(() => {
    const tempArr: KeyboardItemMetaData[] = [];
    if (schemes?.length) {
      schemes?.forEach((item, index) => {
        tempArr.push({
          keyboardAddToCart: false,
          keyboardIsActive: false,
          keyboardEditQty: false,
          keyboardCallback: keyboardCallback,
          keyboardListIndex: index,
        });
      });
    }
    if (tempArr && tempArr[0]) {
      tempArr[0].keyboardEditQty = true;
    }
    setSearchItemMetaData(tempArr);
  }, [schemes, schemes[0]?.id]);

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
      const isSelected = currentActiveIndex === index;
      if (keyboardItemMetaData[index]) {
        if (isSelected) {
          keyboardItemMetaData[index].keyboardIsActive = true;
        } else {
          keyboardItemMetaData[index].keyboardIsActive = false;
        }
      }
      const promotionType = item.promotionType;
      const isBuyXGetY =
        promotionType === SchemeTypes.BUYXGETY ||
        promotionType === 'buy_x_get_y';
      const isProductDiscount =
        promotionType === 'product_discount' ||
        promotionType === SchemeTypes.PRODUCTDISCOUNT;
      const productInACart =
        orderLines.find((x: POLineData) => Number(x?.promotionId) === item?.id)
          ?.quantity || 0;
      console.log("item", item)
      return {
        id: item?.id,
        schemeCode: item?.id,
        customerSchemeCode: {
          title: item?.id,
          image: (
            <TouchableOpacity
              onPress={() => {
                if (productInACart === 0) {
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
                    productInACart === 0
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
          keyboardItemMetaData: keyboardItemMetaData[index],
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
          packSize: item?.packSize ?? '1'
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
  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(schemes) ?? []}
      containerRef={containerRef}
      currentActiveIndex={currentActiveIndex}
      listItemRefs={listItemRefs}
    />
  );
};

export const getToolTipMap = (scheme: Scheme) => {
  const now = moment();
  const startMoment = moment(scheme?.startsAt);
  const endMoment = moment(scheme?.endsAt);

  const isComingSoon = startMoment?.isAfter(now);
  const isExpired = endMoment?.isBefore(now);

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
