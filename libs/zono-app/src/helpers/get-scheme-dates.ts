import moment from 'moment';
import { Strings } from '../constants';
import { colors } from '../styles';

export const getSchemeStartEndDates = (startsAt: string, endsAt: string) => {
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
    ? colors['lightTheme'].steelBlueOpacity20
    : isExpired
    ? colors['lightTheme'].cherryRed
    : colors['lightTheme'].cashyGreen;

  const dates = isComingSoon
    ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
    : isExpired
    ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
    : `${startMoment?.format('Do MMMM')} - ${endMoment?.format(
        'Do MMMM YYYY'
      )}`;

  return { status, color, dates };
};
