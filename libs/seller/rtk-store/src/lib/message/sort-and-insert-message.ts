import { MessageEnvelope } from '@zonofi/common';

export const insertSorted = (arr: MessageEnvelope[], item: MessageEnvelope) => {
  const time = item.displayTimetoken;

  let left = 0;
  let right = arr.length;

  while (left < right) {
    const mid = (left + right) >> 1;
    if (arr[mid].displayTimetoken <= time) left = mid + 1;
    else right = mid;
  }

  arr.splice(left, 0, item);
};
