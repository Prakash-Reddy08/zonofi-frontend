import {
  FetchReturnOrderDetailsResponse,
  ReturnOrderLine,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { ReturnOrderLineStatusEnum } from '../types';
import { SVGS } from '../assets';
import _ from 'lodash';
import { Divider } from 'react-native-paper';
import { DetailsItem, Text } from '../common';
import { ReturnLineDetails } from './return-line-details';
import { getReturnStatus } from '../helpers';

interface ReturnBatchItemProps {
  item?: ReturnOrderLine;
  summaryData?: FetchReturnOrderDetailsResponse;
}

export const ReturnBatchItem: React.FC<ReturnBatchItemProps> = ({
  item,
  summaryData,
}) => {
  return (
    <React.Fragment>
      <View style={[globalStyles.pV16]}>
        <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
          {item?.sku && (
            <>
              <DetailsItem
                value={item?.sku}
                valueStyle={globalStyles.ttHovesMedium10}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium10,
                  globalStyles.pH7,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {Strings.LINE_SEPARATOR}
              </Text>
            </>
          )}
          <DetailsItem
            value={Strings.BATCH_NUM_X.replace('X', item?.batchNumber)}
            valueColor={colors['lightTheme'].textPrimary}
          />
          {item?.status &&
            getReturnStatus(summaryData?.status) ===
              Strings.APPROVED_BY_CFA && (
              <>
                <Text
                  style={[
                    globalStyles.ttHovesMedium10,
                    globalStyles.pH7,
                    {
                      color: colors['lightTheme'].textSecondary,
                    },
                  ]}
                >
                  {Strings.LINE_SEPARATOR}
                </Text>
                <DetailsItem
                  icon={
                    <View style={[globalStyles.pR4, globalStyles.pB2]}>
                      {item?.status === ReturnOrderLineStatusEnum.Accepted ? (
                        // @ts-ignore
                        <SVGS.AcceptTick height={12} width={12} />
                      ) : (
                        // @ts-ignore
                        <SVGS.RejectCross height={12} width={12} />
                      )}
                    </View>
                  }
                  value={
                    Object.entries(ReturnOrderLineStatusEnum).find(
                      (x) => x[1] === item?.status
                    )[0]
                  }
                  valueColor={
                    item?.status === ReturnOrderLineStatusEnum.Accepted
                      ? colors['lightTheme'].cashyGreen
                      : colors['lightTheme'].cherryRed
                  }
                />
              </>
            )}
        </View>
        {item?.productVariant?.name && (
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mV5,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {_.startCase(_.camelCase(item?.productVariant?.name))}
          </Text>
        )}
        <ReturnLineDetails
          isMapped={!_.isEmpty(item?.batchId)}
          pts={Number(item?.unitPrice)}
          quantity={item?.quantity}
          expiryDate={item?.expiryDate}
          category={item?.category}
          returnType={item?.returnType}
          invoiceNumber={item?.invoiceNumber}
        />
        {!_.isEmpty(item?.remarks) && (
          <View
            style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mT12]}
          >
            <SVGS.Comment />
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.mL4,
                { color: colors['lightTheme'].burntUmber },
              ]}
            >
              {Strings.CFA_COMMENT}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium10,
                { color: colors['lightTheme'].burntUmber },
              ]}
            >
              {item?.remarks[0]?.comment}
            </Text>
          </View>
        )}
      </View>
      <Divider style={[globalStyles.divider]} />
    </React.Fragment>
  );
};
