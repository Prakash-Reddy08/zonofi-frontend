/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';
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
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          width: 80,
          backgroundColor: type ? '#EFFBDA' : '#C935321A',
          flexDirection: 'row',
        }}
      >
        {Icon}
        <Text
          style={{
            fontSize: 10,
            color: type ? '#7AA049' : '#C93532',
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
          <Text style={{ fontSize: 16, paddingBottom: 8 }}>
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
            }}
          >{`Mobile Number: ${mobile} | City: ${city} | State: ${state}`}</Text>
        </View>
      }
      right={
        <TouchableOpacity
          style={{ flexDirection: 'row' }}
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
              color: theme.secondary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 12,
            }}
          >
            View Details
          </Text>
          <Icon
            type={'font-awesome'}
            name={'arrow-circle-right'}
            color={theme.secondary}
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
