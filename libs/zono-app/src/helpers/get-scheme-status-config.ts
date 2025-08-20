import moment from 'moment';
import { Strings } from '../locales';
import { colors } from '../styles';

export const getSchemeStatusConfig = (startsAt: string, endsAt: string) => {
  const now = moment();
  const startMoment = moment(startsAt);
  const endMoment = moment(endsAt);

  const isComingSoon = startMoment?.isAfter(now);
  const isExpired = endMoment?.isBefore(now);

  const status = isComingSoon
    ? Strings.COMING_SOON
    : isExpired
      ? Strings.EXPIRED
      : Strings.ACTIVE;

  const color = isComingSoon
    ? colors['lightTheme'].navyBlue
    : isExpired
      ? colors['lightTheme'].cherryRed
      : colors['lightTheme'].darkGreen;

  const backgroundColor = isComingSoon
    ? colors['lightTheme'].blue10Opacity
    : isExpired
      ? colors['lightTheme'].cherryRedOpacity10
      : colors['lightTheme'].lightMint;

  return { status, color, backgroundColor };
};
