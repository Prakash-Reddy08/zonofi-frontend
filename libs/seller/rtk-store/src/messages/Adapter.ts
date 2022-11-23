import { EntityId } from '@reduxjs/toolkit';
import _ from 'lodash';
import _isEmpty from 'lodash/isEmpty';
import { createSelector } from 'reselect';

const selectId = (message: any) => message?._id;
const sort = (a, b) =>
  b.createdAt?.toString().localeCompare(a.createdAt?.toString());

const selectIdValue = (entity: any) => selectId(entity);
function removeOneMutably(channelID: string, key: EntityId, state: any): void {
  return removeManyMutably(channelID, [key], state);
}
function removeManyMutably(
  channelID: string,
  keys: EntityId[],
  state: any
): void {
  let didMutate = false;
  console.log('remove many', keys, channelID, state);
  keys.forEach((key) => {
    if (key in state.entities) {
      delete state.entities[key];
      didMutate = true;
    }
  });
  console.log('remove many end 1 ', state);
  if (didMutate) {
    console.log('ss', state, state.byChannelID[channelID]);
    state.byChannelID[channelID] = state.byChannelID[channelID].filter((id) => {
      console.log('sss', state.entities[id], id);
      return state.entities[id] ? true : false;
    });
  }
  console.log('remove many end ', state);
}
function removeAllMutably(state: any): void {
  Object.assign(state, {
    byChannelID: {},
    entities: {},
  });
}
function addOneMutably(channelID: string, entity: any, state: any): void {
  return addManyMutably(channelID, [entity], state);
}
function addManyMutably(channelID: string, newModels: any, state: any): void {
  console.log('wer', newModels, channelID, state);
  if (!Array.isArray(newModels)) {
    newModels = Object.values(newModels);
  }
  console.log('before 11 merge in add Msg', channelID, newModels, state);
  const models = newModels.filter((model) => {
    if (!['C', 'P'].includes(model?.channelType)) {
      return !(selectIdValue(model) in state.entities);
    } else {
      return !_isEmpty(model?.data) ? model?.data?.channelId : false;
    }
  });

  if (models.length !== 0) {
    console.log('before merge in add Msg', channelID, models, state);
    mergeByChannelID(channelID, models, state);
  }
}
function setAllMutably(channelID: string, models: any, state: any): void {
  if (!Array.isArray(models)) {
    models = Object.values(models);
  }
  state.entities = {};
  state.byChannelID = [];
  addManyMutably(channelID, models, state);
}
function updateOneMutably(channelID: string, update: any, state: any): void {
  return updateManyMutably(channelID, [update], state);
}
function takeUpdatedModel(models: any, update: any, state: any): boolean {
  // if (!(update._id in state.entities)) {
  //   return false;
  // }
  const original = state.entities[update._id];
  console.log('original', original, update, state);
  const updated = Object.assign({}, original, update.changes);
  console.log('updated', updated);
  const newKey = selectIdValue(updated);
  delete state.entities[update._id];
  models.push(updated);
  return newKey !== update.id;
}
function updateManyMutably(channelID: string, updates: any, state: any): void {
  const models: any[] = [];
  updates.forEach((update) => takeUpdatedModel(models, update, state));
  console.log('update Many 1', models);
  if (models.length !== 0) {
    mergeByChannelID(channelID, models, state);
  }
}
function upsertOneMutably(channelID: string, entity: any, state: any): void {
  return upsertManyMutably(channelID, [entity], state);
}
function upsertManyMutably(channelID: string, entities: any, state: any): void {
  if (!Array.isArray(entities)) {
    entities = Object.values(entities);
  }
  const added: any[] = [];
  const updated: any[] = [];
  console.log('upsert Many 1', entities);
  for (const entity of entities) {
    console.log('upsert Many 2', entity);
    const _id = selectIdValue(entity);
    if (_id in state.entities) {
      updated.push({ _id, changes: entity });
    } else {
      added.push(entity);
    }
  }
  console.log('upsert Many 3', added, updated);
  updateManyMutably(channelID, updated, state);
  addManyMutably(channelID, added, state);
}
function areArraysEqual(a: unknown[], b: unknown[]) {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length && i < b.length; i++) {
    if (a[i] === b[i]) {
      continue;
    }
    return false;
  }
  return true;
}
// function merge(models: T[], state: R): void {
//   models.sort(sort);
//   // Insert/overwrite all new/updated
//   models.forEach((model) => {
//     state.entities[selectId(model)] = model;
//   });
//   const allEntities = Object.values(state.entities) as T[];
//   allEntities.sort(sort);
//   const newSortedIds = allEntities.map(selectId);
//   const {ids} = state;
//   if (!areArraysEqual(ids, newSortedIds)) {
//     state.ids = newSortedIds;
//   }
// }
function mergeByChannelID(channelID: string, models: any[], state: any): void {
  // console.log('0', channelID, models, state);
  const ids = state.byChannelID[channelID] || [];
  // console.log('1', ids);
  models.sort(sort);
  // console.log('2', models);
  // Insert/overwrite all new/updated
  // models.forEach(model => {
  //   state.entities[selectId(model)] = model;
  //   ids.push(model._id);
  // });
  // // console.log('3', state, ids);
  // const uniqueIds = [...new Set(ids)];
  models.forEach((model) => {
    if (!_.isUndefined(model)) {
      state.entities[selectId(model)] = model;
      ids.push(model._id);
    }
  });
  // console.log('3', state, ids);
  const uniqueIds = [...ids];
  const allEntities = getEntitiesForIdsList(state, uniqueIds);
  // console.log('4', allEntities);
  allEntities.sort(sort);
  // console.log('5', allEntities);
  const newSortedIds = allEntities.map(selectId);
  state.byChannelID[channelID] = newSortedIds;
}
function getEntitiesForIdsList(state: any, ids: any) {
  return _.uniq(ids).map((id) => state.entities[id]);
}
export const messagesCRUD = {
  removeOne: removeOneMutably,
  removeMany: removeManyMutably,
  removeAll: removeAllMutably,
  addOne: addOneMutably,
  updateOne: updateOneMutably,
  upsertOne: upsertOneMutably,
  setAll: setAllMutably,
  addMany: addManyMutably,
  updateMany: updateManyMutably,
  upsertMany: upsertManyMutably,
};
/** native Selectors */
const ids = (state, channelID) => state.byChannelID[channelID] || [];
const selectIds = createSelector([ids], (ids) => ids);
const entitites = (state: any) => state.entities;
const selectEntities = createSelector([entitites], (entities) => entities);
const selectAllByChannelID = createSelector(
  [selectIds, selectEntities],
  (ids, entities): any => ids.map((id: any) => entities[id])
);
const selectTotal = createSelector([ids], (ids) => ids.length);
const selectID = (_, id) => id;
const selectById = createSelector(
  [entitites, selectID],
  (entitites, id) => entitites[id]
);
export const messagesNativeSelectors = {
  selectIds,
  selectEntities,
  selectAllByChannelID,
  selectTotal,
  selectById,
};
