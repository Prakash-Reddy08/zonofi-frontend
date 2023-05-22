import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface EmptyViewProps {
  image: string;
  header: string;
  subHeader: string;
  filter?: boolean;
}

export const EmptyView: React.FC<EmptyViewProps> = ({
  image,
  header,
  subHeader,
  filter = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View
        style={{
          width: wp(30),
          height: hp(20),
          justifyContent: 'space-between',
        }}
      >
        <img src={image} alt="" />
        <p
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            fontSize: 16,
            lineHeight: 19,
          }}
        >
          {header}
        </p>
        <p
          style={{
            ...theme.fontConfig.regular,
            color: theme.filter.text,
            fontSize: 12,
            lineHeight: 16,
          }}
        >
          {subHeader}
        </p>
        {filter && (
          <TouchableOpacity onPress={() => dispatch(clearAppliedFilter)}>
            <p
              style={{
                ...theme.fontConfig.bold,
                color: theme.filter.highlight,
                fontSize: 12,
                lineHeight: 16,
              }}
            >
              Clear Filter
            </p>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default EmptyView;
