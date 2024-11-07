import { TouchableOpacity, View } from 'react-native';
import { globalStyles } from '../styles';
import { DateRangeButton } from './date-range-button';
import { SVGS } from '../assets';
import { DateRangeInString } from '../types';

interface BelowTabHeaderProps {
  dateRange: DateRangeInString;
  // actions
  onCalendarClick?: (() => void) | false;
  onFilterClick?: (() => void) | false;
  onSearchClick?: (() => void) | false;
}
export const BelowTabHeader: React.FC<BelowTabHeaderProps> = ({
  onCalendarClick,
  onSearchClick,
  onFilterClick,
  dateRange,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH12]}>
      {/* left actions */}

      <View>
        {onCalendarClick && (
          <DateRangeButton onPress={onCalendarClick} dateRange={dateRange} />
        )}
      </View>

      {/* right actions */}
      <View style={[globalStyles.flexRow]}>
        {onSearchClick && (
          <TouchableOpacity onPress={onSearchClick}>
            <SVGS.SearchIconBold />
          </TouchableOpacity>
        )}
        {onFilterClick && (
          <TouchableOpacity onPress={onFilterClick}>
            <SVGS.FilterIconBold />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
