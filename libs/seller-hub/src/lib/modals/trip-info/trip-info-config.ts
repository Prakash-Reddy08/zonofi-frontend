import { SVGS } from '../../assets';
import { TripInfoTaskType } from '../../types';

export const tripInfoConfig = {
  [TripInfoTaskType.NOT_CLOCKED_IN]: {
    image: SVGS.NoClockInIcon,
    heading: 'Clock In Required',
    subHeading: 'You need to clock in before performing any other actions.',
    buttonText: 'Clock In',
  },

  [TripInfoTaskType.ALREADY_CHECKED_IN]: {
    image: SVGS.ConfirmCheckOut,
    heading: 'Already Checked In',
    subHeading: 'You have already checked in. Proceed with your tasks.',
    buttonText: 'Continue',
  },
};
