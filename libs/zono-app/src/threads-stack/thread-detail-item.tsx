import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { globalStyles, colors } from '../styles';
import { ReactJSXElement } from '@emotion/react/types/jsx-namespace';
import Icon from 'react-native-easy-icon';
import { StyleProp } from 'react-native';
import { ViewStyle } from 'react-native';

export interface ThreadDetailItemProps {
  leftIcon: ReactJSXElement;
  descText: string;
  subDescText?: string;
  count?: string;
  showRightIcon?: boolean;
  onPress: () => void | false;
  textColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  isloading?: boolean;
}

export const ThreadDetailItem = (props: ThreadDetailItemProps) => {
  const {
    textColor,
    onPress,
    showRightIcon = true,
    containerStyle,
    isloading,
  } = props;

  return (
    <TouchableOpacity
      onPress={() => onPress()}
      style={[
        globalStyles.pH16,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        containerStyle,
      ]}
    >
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
          {isloading ? (
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].white}
            />
          ) : (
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
          )}

          {props.subDescText && (
            <Text style={[globalStyles.ttHovesRegular12]}>
              {props.subDescText}
            </Text>
          )}
        </View>
      </View>
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.alignItemsCenter,
          globalStyles.gap15,
        ]}
      >
        {props.count && (
          <Text style={[globalStyles.ttHovesRegular16]}>{props?.count}</Text>
        )}
        {showRightIcon && (
          <Icon
            type={'entypo'}
            name={'chevron-thin-right'}
            size={18}
            style={[globalStyles.mT2, globalStyles.mL3]}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
