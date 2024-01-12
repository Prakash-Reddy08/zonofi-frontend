import { atom } from 'jotai';
import { UserEntity, MessageEnvelope, Themes, MessageFile } from './types';
import { getCurrentChannelId, store } from '@zonofi/seller-rtk-store';

export const ThemeAtom = atom<Themes | ''>('light');
ThemeAtom.debugLabel = 'ThemeAtom';
// export const CurrentChannelAtom = atom<string>('');
// CurrentChannelAtom.debugLabel = 'CurrentChannelAtom';
export const SubscribeChannelsAtom = atom<string[]>([]);
SubscribeChannelsAtom.debugLabel = 'SubscribeChannelsAtom';
export const SubscribeChannelGroupsAtom = atom<string[]>([]);
SubscribeChannelGroupsAtom.debugLabel = 'SubscribeChannelGroupsAtom';
export const UsersMetaAtom = atom<UserEntity[]>([]);
// export const MessagesAtom = atom<{ [channel: string]: MessageEnvelope[] }>({});
// export const PaginationAtom = atom<{ [channel: string]: boolean }>({});
export const TypingIndicatorAtom = atom({});
export const TypingIndicatorTimeoutAtom = atom<number>(10);
// export const LocalFiles = atom<{ [message: string]: MessageFile[] }>({});

export const RetryFunctionAtom = atom<{
  function: <T>(fn: () => Promise<T>) => Promise<T>;
}>({
  function: () => null,
});

export const ErrorFunctionAtom = atom<{ function: (error: Error) => void }>({
  function: (error: Error) => console.error(error),
});

export const MissingUserCallbackAtom = atom<{
  function?: (userId: string) => UserEntity | Promise<UserEntity>;
}>({
  function: undefined,
});

export const RequestMissingUserAtom = atom(
  null,
  async (get, set, userId: string) => {
    const missingUserCallback = get(MissingUserCallbackAtom).function;
    if (!missingUserCallback) return;
    const missingUser = await missingUserCallback(userId);
    set(UsersMetaAtom, [...get(UsersMetaAtom), missingUser]);
  }
);

// export const CurrentChannelMessagesAtom = atom(
//   (get) =>
//     get(MessagesAtom) ? get(MessagesAtom)[get(CurrentChannelAtom)] || [] : [],
//   (get, set, value) =>
//     set(
//       MessagesAtom,
//       Object.assign({}, get(MessagesAtom), { [get(CurrentChannelAtom)]: value })
//     )
// );

// export const CurrentChannelPaginationAtom = atom(
//   (get) => {
//     return get(PaginationAtom)[get(CurrentChannelAtom)] || false;
//   },
//   (get, set, value) => {
//     return set(
//       PaginationAtom,
//       Object.assign({}, get(PaginationAtom), {
//         [get(CurrentChannelAtom)]: value,
//       })
//     );
//   }
// );

const currentChannel = getCurrentChannelId(store.getState());

export const CurrentChannelTypingIndicatorAtom = atom(
  (get) => get(TypingIndicatorAtom)[currentChannel] || {},
  (get, set, value) =>
    set(
      TypingIndicatorAtom,
      Object.assign({}, get(TypingIndicatorAtom), {
        [currentChannel]: value,
      })
    )
);
