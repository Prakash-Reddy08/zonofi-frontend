import { View, Text, Pressable } from 'react-native';
import { globalStyles, colors } from '../styles';
import { ReactJSXElement } from '@emotion/react/types/jsx-namespace';
import Icon from 'react-native-easy-icon';

interface ThreadDetailItemProps {
  item: {
    leftIcon: ReactJSXElement;
    descText: string;
    subDescText?: string;
    count?: string;
    showRightIcon?: boolean;
    onPress: () => void | false;
    textColor?: string;
  };
}

export const ThreadDetailItem = (props: ThreadDetailItemProps) => {
  const {
    item,
    item: { textColor, onPress, showRightIcon = true },
  } = props;

  return (
    <Pressable
      onPress={() => onPress()}
      style={[
        globalStyles.pH16,
        {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.alignItemsCenter,
          globalStyles.gap12,
        ]}
      >
        {item?.leftIcon}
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
            {item?.descText}
          </Text>
          {item.subDescText && (
            <Text style={[globalStyles.ttHovesRegular12]}>
              {item.subDescText}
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
        {item.count && (
          <Text style={[globalStyles.ttHovesRegular16]}>{item?.count}</Text>
        )}
        {showRightIcon && (
          <Icon
            type={'entypo'}
            name={'chevron-thin-right'}
            size={18}
            style={{
              marginTop: 2,
              marginLeft: 3,
              fontWeight: 'bold',
            }}
          />
        )}
      </View>
    </Pressable>
  );
};
