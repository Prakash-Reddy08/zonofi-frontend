import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';

export const getToolTipMap = (scheme: any) => {
  const startMoment = moment.utc(scheme?.startsAt);
  const endMoment = moment.utc(scheme?.endsAt);
  const isComingSoon = startMoment.isAfter(moment());
  const isExpired = endMoment.isBefore(moment());

  const text = isComingSoon ? 'Coming Soon' : isExpired ? 'Expired' : 'Active';
  const color = isComingSoon ? '#262626' : isExpired ? '#631805' : '#135439';
  const image = isComingSoon
    ? SVGS.CommingSoon
    : isExpired
    ? SVGS.Expired
    : SVGS.Active;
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
