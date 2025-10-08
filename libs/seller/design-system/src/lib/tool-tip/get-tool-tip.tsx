import { SHARED_SVGS } from '@zonofi/shared';
import moment from 'moment';

export const getToolTipMap = (scheme: any) => {
  const startMoment = moment.utc(scheme?.startsAt);
  const endMoment = moment.utc(scheme?.endsAt);
  const isComingSoon = startMoment.isAfter(moment());
  const isExpired = endMoment.isBefore(moment());

  const text = isComingSoon ? 'Coming Soon' : isExpired ? 'Expired' : 'Active';
  const color = isComingSoon ? '#262626' : isExpired ? '#631805' : '#135439';
  const image = isComingSoon
    ? SHARED_SVGS.ComingSoon
    : isExpired
      ? SHARED_SVGS.Expired
      : SHARED_SVGS.Active;
  const bgColor = isComingSoon ? '#C2DBFF' : isExpired ? '#FCEBE7' : '#ccefE0';
  const title = isComingSoon
    ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
    : isExpired
      ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
      : `${startMoment?.format('Do MMMM')} - ${endMoment?.format(
          'Do MMMM YYYY'
        )}`;

  return {
    text,
    color,
    image,
    bgColor,
    title,
  };
};
