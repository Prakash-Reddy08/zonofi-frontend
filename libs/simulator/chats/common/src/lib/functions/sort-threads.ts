import { ChannelDetails } from '@zonofi/simulator-store';

export const sortThreads = (threads: ChannelDetails[]) =>
  threads.sort(
    (a, b) =>
      Number(b.latestMessageTimeToken || '0') -
      Number(a.latestMessageTimeToken || '0')
  );
