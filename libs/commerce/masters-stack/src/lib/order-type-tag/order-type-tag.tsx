import { SVGS } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
  ThemeContext,
  CustomSvg,
  TagStyle,
  Tag,
  CustomPopUp,
  colors,
  DetailsItem,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Divider } from 'react-native-paper';

export interface OrderTypeTagProps {
  type: string;
  category: 'Order' | 'Return';
  fileDateTime?: string;
  downloadFile?: () => void;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const orderTypeConfig: OrderTypeConfig = {
    [OrderImportSourceEnum.MANUAL]: {
      label: `Manual ${category}`,
      svg: SVGS.SearchProperty,
      theme: theme.orderTypeTags.manual,
    },
    [OrderImportSourceEnum.UPLOAD]: {
      label: `Upload ${category}`,
      svg: SVGS.UploadFile,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.upload,
    },
    [OrderImportSourceEnum.EMAIL]: {
      label: `Email ${category}`,
      svg: SVGS.Bot,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.email,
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
        config.svgRight ? (
          type !== OrderImportSourceEnum.MANUAL && fileDateTime ? (
            <CustomPopUp
              icon={
                <CustomSvg
                  svg={config.svgRight}
                  colors={{ fill: theming?.text }}
                />
              }
              event="hover"
              arrow={true}
              content={
                <View
                  style={[
                    { backgroundColor: theme.primary },
                    {
                      paddingVertical: 16,
                      maxWidth: 250,
                      shadowColor: colors.black.color,
                      shadowOpacity: 0.08,
                      shadowRadius: 12,
                      shadowOffset: { height: 4, width: 0 },
                    },
                  ]}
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
                  {downloadFile ? (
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
                            fontSize: 16,
                            ...theme.fontConfig.regular,
                            marginLeft: 5,
                          }}
                        >
                          Download File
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
