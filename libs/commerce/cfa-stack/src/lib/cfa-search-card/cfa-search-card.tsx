/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { UpdateProps } from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';

export interface CfaSearchCardProps {
  name?: string;
  code?: string;
  mobile?: number;
  city?: number;
  state?: number;
  enableDivider?: boolean;
  status?: boolean;
  id?: any;
  onOpenDrawer?: (obj: UpdateProps) => void;
}

export const CfaSearchCard: React.FC<CfaSearchCardProps> = ({
  name,
  code,
  mobile,
  city,
  state,
  enableDivider,
  status,
  onOpenDrawer,
  id,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
    return (
      <View
        style={{
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          width: 80,
          backgroundColor: type
            ? 'rgba(100, 230, 186, 0.1)'
            : 'rgba(232, 91, 73, 0.1)',
          flexDirection: 'row',
        }}
      >
        {Icon}
        <Text
          style={{
            fontSize: 10,
            color: type ? '#00C17F' : '#C93532',
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      </View>
    );
  };
  return (
    <SearchCard
      left={
        <View>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
            }}
          >
            {Parser(`${code ?? ''}-${name ?? ''}`)}
          </Text>
          <View style={{ marginVertical: 5 }}>
            {status
              ? getTag(
                  'Unlocked',
                  <Icon
                    type={'evilicon'}
                    name={'unlock'}
                    color={'#00C17F'}
                    size={14}
                  />,
                  true
                )
              : getTag(
                  'Locked',
                  <Icon
                    type={'evilicon'}
                    name={'lock'}
                    color={'#E85B49'}
                    size={14}
                  />,
                  false
                )}
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >{`Mobile Number: ${mobile} | City: ${city} | State: ${state}`}</Text>
        </View>
      }
      right={
        <TouchableOpacity
          style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
          onPress={() => {
            //@ts-ignore
            onOpenDrawer({
              id: id?.toString() ?? '-',
              cfaCode: code?.toString() ?? '-',
            });
          }}
        >
          <Text
            style={{
              color: colors.steelBlue.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 12,
            }}
          >
            View Details
          </Text>
          <Icon
            type={'font-awesome'}
            name={'arrow-circle-right'}
            color={colors.steelBlue.color}
            size={12}
            style={{ marginLeft: 8, marginTop: 3 }}
          />
        </TouchableOpacity>
      }
      enableDivider={enableDivider}
    />
  );
};

export default CfaSearchCard;
