import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Tag } from '../common';
import { PoFile } from '@zonofi/seller-rtk-store';
import { PoFileTemplateStatus } from '../types';
import { Strings } from '../constants';
import moment from 'moment';
import _ from 'lodash';

interface PoDetailsPrimaryInfoProps {
  item: PoFile;
}
export const PoDetailsPrimaryInfo: React.FC<PoDetailsPrimaryInfoProps> = ({
  item,
}) => {
  const mappedItemLines =
    item?.lines?.filter((x) =>
      (
        [
          PoFileTemplateStatus.MAPPED,
          PoFileTemplateStatus.ORDER_CREATED,
        ] as string[]
      ).includes(x.status)
    ).length ?? 0;
  const skuCount = item?.skuCount ?? 0;
  const isZero = (num: number) => {
    return num === 0;
  };
  return (
    <View
      style={[globalStyles.flex1, globalStyles.pH12, globalStyles.shadowLight]}
    >
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.PO_X.replace('X', `${item.number ? item.number : '-'}`)}
      </Text>
      <Text
        style={[
          globalStyles.poppinRegular12,
          globalStyles.pB10,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {Strings.CREATED_ON_X.replace(
          'X',
          moment(item?.uploadedDate).format(Strings.DAY_AND_TIME_DATE_FORMAT)
        )}
      </Text>
      <View style={[globalStyles.flexWrap, globalStyles.flexRow]}>
        {!isZero(skuCount) && (
          <Tag
            backgroundColor={colors['lightTheme'].antiqueWhite}
            text={Strings.MAPPED_DIVISION.replace(
              'X',
              mappedItemLines.toString()
            ).replace('Y', skuCount.toString())}
            textColor={colors['lightTheme'].milkChocolate}
            containerStyle={[globalStyles.mR4, globalStyles.mB4]}
            variant="small"
          />
        )}
        <Tag
          backgroundColor={colors['lightTheme'].grey25Opacity}
          text={Strings.TOTAL_AMT.replace(
            'X',
            item?.totalWithTax ? item?.totalWithTax?.toLocaleString() : '-'
          )}
          textColor={colors['lightTheme'].black}
          containerStyle={[globalStyles.mR4, globalStyles.mB4]}
          variant="small"
        />
        {(item.status === PoFileTemplateStatus.PARSING_FAILED ||
          item.status === PoFileTemplateStatus.TEMPLATE_NOT_AVAILABLE) && (
          <Tag
            backgroundColor={colors['lightTheme'].darkRed15Opacity}
            text={Strings.TEMP_NOT_FOUND}
            textColor={colors['lightTheme'].darkRed}
            containerStyle={[globalStyles.mR4, globalStyles.mB4]}
            variant="small"
          />
        )}
        {!_.isNil(item.freshdeskTicketId) && (
          <Tag
            backgroundColor={colors['lightTheme'].tangerine15Opacity}
            text={Strings.TICKET_CREATED}
            textColor={colors['lightTheme'].tangerine}
            containerStyle={[globalStyles.mR4, globalStyles.mB4]}
            variant="small"
          />
        )}
      </View>
    </View>
  );
};
