import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { ACTUAL_WIDTH } from '../constants';
import { Text } from './text';
import Icon from 'react-native-easy-icon';
import Clipboard from '@react-native-clipboard/clipboard';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';
import { Strings } from '../locales';
interface InputFieldProps {
  icon: any;
  label: string;
  value: string;
  nextHasIcon?: boolean;
  isLastItem?: boolean;
  isCustomer?: boolean;
}

interface LabelValueViewProps {
  label: string;
  value: string;
  onCopy?: (label: string, value: string) => void;
  showCopy: boolean;
}

const LabelValueView: React.FC<LabelValueViewProps> = ({
  label,
  value,
  onCopy,
  showCopy,
}) => (
  <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
    <View>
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
          {
            color: colors['lightTheme'].textPrimary,
            maxWidth: ACTUAL_WIDTH * 0.7,
          },
        ]}
      >
        {value}
      </Text>
    </View>
    {showCopy && (
      <TouchableOpacity
        style={[globalStyles.pR20]}
        activeOpacity={0.7}
        hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
        onPress={() => onCopy?.(label, value)}
      >
        <Icon
          type={'material'}
          name={'content-copy'}
          size={20}
          color={colors['lightTheme'].textSecondaryGRey}
          style={{
            transform: [{ scaleY: -1 }],
          }}
        />
      </TouchableOpacity>
    )}
  </View>
);

export const InputField: React.FC<InputFieldProps> = ({
  icon,
  label,
  value,
  nextHasIcon,
  isLastItem,
  isCustomer = false,
}) => {
  const labelData = [
    Strings.PHONE_NUMBER,
    `${Strings.PHONE_NUMBER} *`,
    Strings.EMAIL_ID,
  ];

  const onCopy = (label: string, value: string) => {
    Clipboard.setString(value);
    dispatch(
      showToast({
        message: `${label} successfully copied`,
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };
  return (
    <View style={[globalStyles.flexRowAlCenter, globalStyles.mL10]}>
      {icon ? icon : <View style={{ width: 28, height: 24 }} />}
      <View style={[globalStyles.flex1]}>
        <View
          style={[
            globalStyles.mL15,
            {
              paddingTop: icon ? 20 : 8,
              paddingBottom: nextHasIcon || isLastItem ? 20 : 8,
            },
          ]}
        >
          {labelData.includes(label) ? (
            <LabelValueView
              label={label}
              value={value}
              onCopy={onCopy}
              showCopy={true}
            />
          ) : (
            <LabelValueView label={label} value={value} showCopy={false} />
          )}

          {isCustomer &&
            (label === `${Strings.EMAIL_ID}` ||
              label === Strings.PHONE_NUMBER ||
              label === `${Strings.PHONE_NUMBER} *`) && (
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
  );
};
