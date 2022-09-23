import { createTransform } from 'redux-persist';
import _cloneDeep from 'lodash/cloneDeep';

const mediaTransform = createTransform(
  // transform state on its way to being serialized and persisted.
  (inboundState, key) => {
    // convert mySet to an Array.
    console.log('inbound state', inboundState);
    let mediaState = _cloneDeep(inboundState.media);
    Object.values(mediaState.entities).filter((entity) => {
      if (
        ['UF'].includes(entity.storageStatus) ||
        (['P'].includes(entity.storageStatus) && entity.isLoading)
      ) {
        return true;
      } else {
        delete mediaState.entities[entity.mediaID];
        return false;
      }
    });

    mediaState.ids = mediaState.ids.filter((id) => id in mediaState.entities);
    console.log('inbound state final', { ...inboundState, media: mediaState });
    return { ...inboundState, media: mediaState };
  },
  // transform state being rehydrated
  (outboundState, key) => {
    // convert mySet back to a Set.

    return { ...outboundState };
  },
  // define which reducers this transform gets called for.
  { whitelist: ['mediaData'] }
);

export default mediaTransform;
