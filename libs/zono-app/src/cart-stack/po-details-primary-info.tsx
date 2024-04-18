import React, { useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Tag } from '../common';
import { PoFileTemplateStatus } from '../types';
import { Strings } from '../constants';
import moment from 'moment';
import _ from 'lodash';
import { getFormattedAmount } from '../helpers';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

interface PoDetailsPrimaryInfoProps {
  poNumber: string;
  skuCount: number;
  mappedLineCount: number;
  uploadedDate: string;
  totalAmt: number;
  status: string;
  freshdeskTicketId?: number;
  onPress: () => void;
}
export const PoDetailsPrimaryInfo: React.FC<PoDetailsPrimaryInfoProps> = ({
  poNumber,
  skuCount,
  mappedLineCount,
  uploadedDate,
  totalAmt,
  status,
  freshdeskTicketId = null,
  onPress,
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

  const getUploadDateText = React.useCallback(() => {
    let currentYear = new Date().getFullYear();

    if (new Date(uploadedDate).getFullYear() === currentYear) {
      return moment(uploadedDate).format('MMM D, hh:mm a');
    }
    return moment(uploadedDate).format('D MMM YY, hh:mm a');
  }, [uploadedDate]);

  return (
    <View
      style={[globalStyles.flex1, globalStyles.pH12, globalStyles.shadowLight]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {Strings.PO_X.replace('X', poNumber)}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.pB10,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.CREATED_ON_X.replace('X', getUploadDateText())}
          </Text>
        </View>
        <TouchableOpacity
          onPress={onPress}
          style={[globalStyles.alignSelfCenter]}
        >
          <Icon
            name="chevron-thin-right"
            type="entypo"
            color={colors['lightTheme'].brandiesBlue}
            size={24}
            style={[globalStyles.alignSelfCenter]}
          />
        </TouchableOpacity>
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mB8]} />
      <View style={[globalStyles.flexWrap, globalStyles.flexRow]}>
        {!isZero(skuCount) && (
          <Tag
            backgroundColor={colors['lightTheme'].antiqueWhite}
            text={Strings.MAPPED_DIVISION.replace(
              'X',
              mappedLineCount.toString()
            ).replace('Y', skuCount.toString())}
            textColor={colors['lightTheme'].milkChocolate}
            containerStyle={[
              globalStyles.mR4,
              globalStyles.mB4,
              globalStyles.borderRd2,
            ]}
            iconLeft={<SVGS.RightArrowDot />}
          />
        )}
        <Tag
          backgroundColor={colors['lightTheme'].grey25Opacity}
          text={Strings.TOTAL_AMT.replace(
            'X',
            totalAmt === 0 ? '-' : getFormattedAmount(totalAmt)
          )}
          textColor={colors['lightTheme'].black}
          containerStyle={[
            globalStyles.mR4,
            globalStyles.mB4,
            globalStyles.borderRd2,
          ]}
        />
        {isTempalateNotFound && (
          <Tag
            backgroundColor={colors['lightTheme'].darkRed15Opacity}
            text={Strings.TEMP_NOT_FOUND}
            textColor={colors['lightTheme'].danger}
            containerStyle={[
              globalStyles.mR4,
              globalStyles.mB4,
              globalStyles.borderRd2,
            ]}
            iconLeft={<SVGS.Warning />}
          />
        )}
        {!_.isNil(freshdeskTicketId) && (
          <Tag
            backgroundColor={colors['lightTheme'].tangerine15Opacity}
            text={Strings.TICKET_CREATED}
            textColor={colors['lightTheme'].tangerine}
            containerStyle={[
              globalStyles.mR4,
              globalStyles.mB4,
              globalStyles.borderRd2,
            ]}
            variant="small"
          />
        )}
      </View>
    </View>
  );
};
