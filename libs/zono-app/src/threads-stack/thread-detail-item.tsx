import {
  View,
  ActivityIndicator,
  ColorValue,
} from 'react-native';
import { globalStyles, colors } from '../styles';
import Icon from 'react-native-easy-icon';
import { StyleProp } from 'react-native';
import { ViewStyle } from 'react-native';
import { Switch, Text, TouchableEvent } from '../common';
import { Strings } from '../constants';
import { TrackEventType } from '@zonofi/seller-rtk-store';

export interface ThreadDetailItemProps {
  leftIcon: JSX.Element;
  rightIcon?: JSX.Element;
  descText: string;
  subDescText?: string;
  eventType?: TrackEventType;
  subSubDescText?: string;
  count?: number;
  isloading?: boolean;
  showRightIcon?: boolean;
  onPress: (() => void) | false;
  textColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  loaderColor?: ColorValue;
  showRightSwiper?: boolean;
  isEnabled?: boolean;
  onSwitchChange?: () => void;
}

export const ThreadDetailItem = (props: ThreadDetailItemProps) => {
  const {
    textColor,
    onPress,
    showRightIcon = true,
    containerStyle,
    isloading,
    loaderColor,
    showRightSwiper = false,
    isEnabled,
    onSwitchChange,
    count,
    eventType,
  } = props;
  return (
    <TouchableEvent
      activeOpacity={0.7}
      onPress={() => onPress && onPress()}
      eventType={eventType}
      style={[
        globalStyles.pH12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        containerStyle,
      ]}
    >
      {isloading ? (
        <ActivityIndicator
          size={'small'}
          color={loaderColor}
          style={[globalStyles.mL10]}
        />
      ) : (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.alignItemsCenter,
            globalStyles.gap12,
            globalStyles.flex80Percent,
          ]}
        >
          {props?.leftIcon}
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: textColor
                    ? textColor
                    : colors['lightTheme'].secondaryBlack,
                },
              ]}
            >
              {props?.descText}
            </Text>

            {props.subDescText && (
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.mT2,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {props.subDescText}
                {!!props.subSubDescText && (
                  <>
                    {` ${Strings.DOT_SEPERATOR_M} `}
                    <Text style={{ color: colors['lightTheme'].limeGreen }}>
                      {props.subSubDescText}
                    </Text>
                  </>
                )}
              </Text>
            )}
          </View>
        </View>
      )}

      <View
        style={[
          globalStyles.flexRow,
          globalStyles.alignItemsCenter,
          globalStyles.gap15,
        ]}
      >
        {count !== undefined && (
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              {
                color: colors['lightTheme'].textPrimaryGrey,
              },
            ]}
          >
            {count}
          </Text>
        )}
        {showRightIcon &&
          (props?.rightIcon ? (
            props?.rightIcon
          ) : (
            <Icon
              type={'entypo'}
              name={'chevron-thin-right'}
              color={colors['lightTheme'].textSecondaryGRey}
              size={18}
              style={[globalStyles.mT2, globalStyles.mL3]}
            />
          ))}
        {showRightSwiper && (
          <Switch
            value={Boolean(isEnabled)}
            onValueChange={() => onSwitchChange?.()}
          />
        )}
      </View>
    </TouchableEvent>
  );
};
