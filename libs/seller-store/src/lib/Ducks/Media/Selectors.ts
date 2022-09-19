//@ts-nocheck
import { mediaAdapter } from './MediaSlice';
import { store } from '../../root/ReduxStore';

export const mediaSelectors = mediaAdapter.getSelectors((state) => state.media);

export const mediaNativeSelectors = mediaAdapter.getSelectors();

export const getAllMediaItems = (media) => {
  if (!media) {
    media = store.getState().mediaData.media;
  }
  return mediaNativeSelectors.selectAll(media);
};
export const getAllMediaItemIds = (media) => {
  return mediaNativeSelectors.selectIds(media);
};
export const getMediaItemsById = (ids, media) => {
  if (!media) {
    media = store.getState().mediaData.media;
  }

  const mediaIds = ids.map((id) => {
    return mediaNativeSelectors.selectById(media, id);
  });
  return mediaIds;
};
export const getMediaItemById = (id, media) => {
  if (!media) {
    media = store.getState().mediaData.media;
  }
  return mediaNativeSelectors.selectById(media, id);
};
export const getMediaItemsCount = (media) => {
  if (!media) {
    media = store.getState().mediaData.media;
  }
  return mediaNativeSelectors.selectTotal(media);
};
