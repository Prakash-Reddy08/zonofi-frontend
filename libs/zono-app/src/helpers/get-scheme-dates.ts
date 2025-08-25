import moment from 'moment';
import { Strings } from '../locales';
import { colors } from '../styles';
import _ from 'lodash';

export const getSchemeStartEndDates = (startsAt: string, endsAt: string) => {
  const now = moment();
  const dommmyyyyf = 'Do MMMM, YYYY';

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format(dommmyyyyf)}`;
    } else {
      return '';
    }
  };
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
    ? `Starts on ${getSelectedDay(startsAt)}`
    : isExpired
      ? `Expired on ${getSelectedDay(endsAt)}`
      : `${getSelectedDay(startsAt)} - ${getSelectedDay(endsAt)}`;

  return { status, color, dates };
};
