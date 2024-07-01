import { SVGS } from '@zonofi/commerce-design-system';
import { OrderImportSourceEnum } from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  CustomSvg,
  TagStyle,
  Tag,
  CustomPopUp,
  DetailsItem,
  SHARED_SVGS,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Divider } from 'react-native-paper';

export interface OrderTypeTagProps {
  type: string;
  category: 'Order' | 'Return';
  fileDateTime?: string;
  downloadFile?: () => void;
  showInfo?: boolean;
}

interface OrderTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    svgRight?: any;
    theme: TagStyle;
  };
}

export const OrderTypeTag: React.FC<OrderTypeTagProps> = ({
  type,
  category,
  fileDateTime,
  downloadFile,
  showInfo = true,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const orderTypeConfig: OrderTypeConfig = {
    [OrderImportSourceEnum.MANUAL]: {
      label: `Manual ${category}`,
      svg: SHARED_SVGS.SearchProperty,
      svgRight: SVGS.InfoComponent,
      theme: theme.orderTypeTags.manual,
    },
    [OrderImportSourceEnum.UPLOAD]: {
      label: `Upload ${category}`,
      svg: SHARED_SVGS.UploadFile,
      svgRight: SVGS.InfoComponent,
      theme: theme.orderTypeTags.upload,
    },
    [OrderImportSourceEnum.EMAIL]: {
      label: `Email ${category}`,
      svg: SHARED_SVGS.Bot,
      svgRight: SVGS.InfoComponent,
      theme: theme.orderTypeTags.email,
    },
    [OrderImportSourceEnum.DTERP]: {
      label: `DT-ERP`,
      svg: SHARED_SVGS.DTERP,
      svgRight: SVGS.InfoComponent,
      theme: theme.orderTypeTags.dterp,
    },
    [OrderImportSourceEnum.WHATSAPP]: {
      label: `WhatsApp ${category}`,
      svg: SHARED_SVGS.UploadFile,
      svgRight: SVGS.InfoComponent,
      theme: theme.orderTypeTags.upload,
    },
  };

  const config = orderTypeConfig[type];
  const theming = config?.theme;

  if (!config) {
    return null;
  }

  return (
    <Tag
      label={config.label}
      style={theming}
      iconLeft={<CustomSvg svg={config.svg} colors={{ fill: theming?.text }} />}
      iconRight={
        config.svgRight && showInfo ? (
          fileDateTime ? (
            <CustomPopUp
              icon={
                <CustomSvg
                  svg={config.svgRight}
                  colors={{ fill: theming?.text }}
                />
              }
              event="hover"
              arrow={true}
              color={theme.primary}
              content={
                <View
                  style={{
                    paddingVertical: 16,
                    maxWidth: 250,
                  }}
                >
                  <View style={{ paddingHorizontal: 16 }}>
                    <Text
                      style={[
                        { ...theme.fontConfig.bold, color: theme.filter.text },
                        { letterSpacing: 1, fontSize: 10 },
                      ]}
                    >
                      {`${config.label.toLocaleUpperCase()} - FILE DETAILS`}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <View style={{ marginLeft: -10 }}>
                        <DetailsItem
                          heading="Date of Upload"
                          value={moment(fileDateTime).format('DD/MM/YYYY')}
                          headingFont={theme.fontConfig.bold}
                        />
                      </View>
                      <View>
                        <DetailsItem
                          heading="Time"
                          value={moment(fileDateTime).format('hh:mm A')}
                          headingFont={theme.fontConfig.bold}
                        />
                      </View>
                    </View>
                  </View>
                  {!_.isUndefined(downloadFile) ? (
                    <>
                      <Divider
                        style={{
                          height: 1,
                          width: '100%',
                          backgroundColor: theme.table.highlight,
                        }}
                      />
                      <TouchableOpacity
                        onPress={downloadFile}
                        style={{
                          marginTop: 8,
                          paddingHorizontal: 16,
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}
                      >
                        <CustomSvg
                          svg={SVGS.Download}
                          colors={{ fill: theme.filter.highlight }}
                        />
                        <Text
                          style={{
                            color: theme.filter.highlight,
                            fontSize: 15,
                            ...theme.fontConfig.regular,
                            marginLeft: 5,
                          }}
                        >
                          Original Uploded File
                        </Text>
                      </TouchableOpacity>
                    </>
                  ) : null}
                </View>
              }
            />
          ) : (
            <CustomSvg svg={config.svgRight} colors={{ fill: theming?.text }} />
          )
        ) : undefined
      }
    />
  );
};

export default OrderTypeTag;
