import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Tag } from '../common';
import { PoFileTemplateStatus } from '../types';
import { Strings } from '../constants';
import moment from 'moment';
import _ from 'lodash';
import { getFormattedAmount } from '../helpers';

interface PoDetailsPrimaryInfoProps {
  poNumber: string;
  skuCount: number;
  mappedLineCount: number;
  uploadedDate: string;
  totalAmt: number;
  status: string;
  freshdeskTicketId?: number;
}
export const PoDetailsPrimaryInfo: React.FC<PoDetailsPrimaryInfoProps> = ({
  poNumber,
  skuCount,
  mappedLineCount,
  uploadedDate,
  totalAmt,
  status,
  freshdeskTicketId = null,
}) => {
  const isZero = (num: number) => {
    return num === 0;
  };

  const isTempalateNotFound = useMemo(
    () =>
      (
        [
          PoFileTemplateStatus.PARSING_FAILED,
          PoFileTemplateStatus.TEMPLATE_NOT_AVAILABLE,
        ] as string[]
      ).includes(status),
    [status]
  );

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
        {Strings.PO_X.replace('X', poNumber)}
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
          moment(uploadedDate).format(Strings.DAY_AND_TIME_DATE_FORMAT)
        )}
      </Text>
      <View style={[globalStyles.flexWrap, globalStyles.flexRow]}>
        {!isZero(skuCount) && (
          <Tag
            backgroundColor={colors['lightTheme'].antiqueWhite}
            text={Strings.MAPPED_DIVISION.replace(
              'X',
              mappedLineCount.toString()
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
            totalAmt === 0 ? '-' : getFormattedAmount(totalAmt)
          )}
          textColor={colors['lightTheme'].black}
          containerStyle={[globalStyles.mR4, globalStyles.mB4]}
          variant="small"
        />
        {isTempalateNotFound && (
          <Tag
            backgroundColor={colors['lightTheme'].darkRed15Opacity}
            text={Strings.TEMP_NOT_FOUND}
            textColor={colors['lightTheme'].darkRed}
            containerStyle={[globalStyles.mR4, globalStyles.mB4]}
            variant="small"
          />
        )}
        {!_.isNil(freshdeskTicketId) && (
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
