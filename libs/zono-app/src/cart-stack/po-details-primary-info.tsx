import _ from 'lodash';
import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { CheckBox, Tag, Text } from '../common';
import { Strings } from '../constants';
import { formatDateTimeWithYearCheck } from '../helpers';
import { colors, globalStyles } from '../styles';
import { PoFileTemplateStatus } from '../types';
import { getFormattedAmount } from '@zonofi/common';
import { PoFile } from '@zonofi/seller-rtk-store';

interface PoDetailsPrimaryInfoProps {
  poNumber: string;
  skuCount: number;
  mappedLineCount: number;
  uploadedDate: string;
  totalAmt: number;
  status: string;
  freshdeskTicketId?: number;
  onPress: () => void;
  handleCheck: (checked: boolean, item: PoFile) => void;
  isSelected: boolean;
  item: PoFile;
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
  handleCheck,
  isSelected,
  item,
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
      style={[globalStyles.flex1, globalStyles.pH4, globalStyles.shadowLight]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <View style={[globalStyles.mR10, globalStyles.mB8]}>
            <CheckBox
              disabled={mappedLineCount === 0}
              onPress={(checked) => handleCheck(checked, item)}
              isSelected={isSelected}
            />
          </View>
          <View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {poNumber}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.pB10,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {Strings.CREATED_ON_X.replace(
                'X',
                formatDateTimeWithYearCheck(uploadedDate)
              )}
            </Text>
          </View>
        </View>
        <View>
          <TouchableOpacity
            onPress={onPress}
            style={[globalStyles.alignSelfCenter, globalStyles.mB10]}
            disabled={skuCount === 0}
          >
            <Icon
              name="chevron-small-right"
              type="entypo"
              color={
                skuCount === 0
                  ? colors['lightTheme'].textSecondaryGRey
                  : colors['lightTheme'].textFour
              }
              size={32}
              style={[globalStyles.alignSelfCenter]}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Divider
        style={[globalStyles.divider, globalStyles.mB16, globalStyles.mT6]}
      />
      <View style={[globalStyles.flexWrap, globalStyles.flexRow]}>
        {!isZero(skuCount) && (
          <Tag
            backgroundColor={colors['lightTheme'].antiqueWhite}
            text={Strings.MAPPED_DIVISION.replace(
              'X',
              mappedLineCount.toString()
            ).replace('Y', skuCount.toString())}
            textColor={colors['lightTheme'].milkChocolate}
            containerStyle={[globalStyles.mR4, globalStyles.borderRd2]}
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
          containerStyle={[globalStyles.mR4, globalStyles.borderRd2]}
        />
        {isTempalateNotFound && (
          <Tag
            backgroundColor={colors['lightTheme'].darkRed15Opacity}
            text={Strings.TEMP_NOT_FOUND}
            textColor={colors['lightTheme'].danger}
            containerStyle={[globalStyles.mR4, globalStyles.borderRd2]}
            iconLeft={<SVGS.Warning />}
          />
        )}
        {!_.isNil(freshdeskTicketId) && (
          <Tag
            backgroundColor={colors['lightTheme'].tangerine15Opacity}
            text={Strings.TICKET_CREATED}
            textColor={colors['lightTheme'].tangerine}
            containerStyle={[globalStyles.mR4, globalStyles.borderRd2]}
            variant="small"
          />
        )}
      </View>
    </View>
  );
};
