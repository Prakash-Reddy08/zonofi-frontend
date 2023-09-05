import { POLines } from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { CfaDivisionListItem } from './cfa-division-list-item';
import { OrderedProductsListItem } from './ordered-products-list-item';
import _ from 'lodash';
import { titleTruncate } from '../helpers';

interface PoLinesListProps {
  data: POLines[];
}

export const PoLinesList: React.FC<PoLinesListProps> = ({ data }) => {
  const [polines, setPolines] = useState<
    {
      id: string;
      name: string;
      subRows: POLines[];
      splitBy: string;
      refOrderNumber: string;
      status: string;
    }[]
  >([]);

  const getGroupedPoFileData = (lines: POLines[], seg: string) => {
    let key: string, id: string | number, name: string;
    switch (seg) {
      case 'CFA':
        key = 'CFA';
        id = 'CFAId';
        name = 'CFA';
        break;
      case 'DIV':
        key = 'divisionName';
        id = 'divisionId';
        name = 'divisionName';
        break;
      case 'TBD':
        key = 'TBD';
        id = 'divisionId';
        name = 'To Be Added';
        break;
      default:
        return [];
    }

    const temp = lines.reduce<{
      [key: string]: {
        id: string;
        name: string;
        subRows: POLines[];
        splitBy: string;
        refOrderNumber: string;
        status: string;
      };
    }>((acc, x, currentIndex) => {
      if (!acc[x[key]]) {
        acc[x[key]] = {
          id: seg === 'TBD' ? currentIndex.toString() : x[id],
          name: x[name] ?? 'To Be Added',
          subRows: [],
          splitBy: seg,
          refOrderNumber: x['refOrderNumber'] || '-',
          status: x['status'] || '-',
        };
      }
      acc[x[key]].subRows.push(x);
      return acc;
    }, {});

    return Object.values(temp);
  };

  const divisionGroup: POLines[] = [],
    cfaGroup: POLines[] = [],
    discardedGroup: POLines[] = [];

  data?.forEach((x) => {
    const isCFAValid =
      (!_.isNil(x.CFAId) && !_.isEmpty(x.CFAId)) ||
      (!_.isNil(x.CFA) && !_.isEmpty(x.CFA));

    const isDivisionValid =
      (!_.isNil(x.divisionId) && !_.isEmpty(x.divisionId)) ||
      (_.isNil(x.divisionName) && !_.isEmpty(x.divisionName));

    if (isCFAValid) {
      cfaGroup.push(x);
    } else if (isDivisionValid) {
      divisionGroup.push(x);
    } else {
      discardedGroup.push(x);
    }
  });

  useEffect(() => {
    const divisionGroupedData = getGroupedPoFileData(divisionGroup, 'DIV').map(
      (x) => {
        return { ...x, split: 'DIV' };
      }
    );
    const cfaGroupedData = getGroupedPoFileData(cfaGroup, 'CFA').map((x) => {
      return { ...x, split: 'CFA' };
    });

    const discardedGroupData = getGroupedPoFileData(discardedGroup, 'TBD').map(
      (x) => {
        return { ...x, split: 'TBD' };
      }
    );
    setPolines([
      ...divisionGroupedData,
      ...cfaGroupedData,
      ...discardedGroupData,
    ]);
  }, [data]);

  return polines.map((val) => {
    return (
      <CfaDivisionListItem
        splitId={val.splitBy}
        list={val.subRows.map((item) => (
          <OrderedProductsListItem
            code={item.productVariant?.sku}
            gstPercent={
              item.taxLines && !_.isEmpty(item.taxLines)
                ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                : 0
            }
            gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
            orderedAmt={Number(item.proratedLinePriceWithTax)}
            invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
            name={titleTruncate(
              item?.productVariant?.translations[0]?.name ?? '-',
              20
            )}
            pts={Number(item.unitPrice)}
            qty={item.quantity}
            tag={item.divisionName}
            promotionId={item.promotionIds}
            promotionPrice={Number(item.discountedLinePrice)}
            invoicedItems={item?.invoiceLineSummary?.totalQty}
          />
        ))}
        name={val.name}
        orderId={''}
        skuCount={val.subRows.length}
        status={''}
      />
    );
  });
};
