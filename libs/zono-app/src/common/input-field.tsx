import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { ACTUAL_WIDTH, Strings } from '../constants';

interface InputField {
  icon: any;
  label: string;
  value: string;
  nextHasIcon?: boolean;
  isLastItem?: boolean;
  isCustomer?: boolean;
}

export const InputField: React.FC<InputField> = ({
  icon,
  label,
  value,
  nextHasIcon,
  isLastItem,
  isCustomer = false,
}) => {
  return (
    <>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.mL10]}>
        {icon ? icon : <View style={{ width: 28, height: 24 }} />}
        <View style={{ flex: 1 }}>
          <View
            style={[
              globalStyles.mL15,
              {
                paddingTop: icon ? 20 : 8,
                paddingBottom: nextHasIcon || isLastItem ? 20 : 8,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {label}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.mT2,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {value}
            </Text>

            {isCustomer &&
              (label === `${Strings.EMAIL_ID}` ||
                label === `${Strings.PHONE_NUMBER}`) && (
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.mR10,
                    globalStyles.mT4,
                    {
                      color: colors['lightTheme'].textSecondary,
                      maxWidth: ACTUAL_WIDTH * 0.7,
                    },
                  ]}
                >
                  {`${Strings.THIS} ${
                    label === Strings.EMAIL_ID
                      ? Strings.FIRM_EMAIL
                      : Strings.FIRM_MOBILE
                  } ${Strings.FIRM_ZOTOK_ACCOUNT}`}
                </Text>
              )}
          </View>
          {(nextHasIcon || !icon || isLastItem) && (
            <Divider style={[globalStyles.divider, globalStyles.mL12]} />
          )}
        </View>
      </View>
    </>
  );
};
