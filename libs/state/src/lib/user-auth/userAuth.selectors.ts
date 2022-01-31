import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { appConfigureStore } from "../store/ReduxStore.store";
import { RootState } from "./interface";
import { userauthAdapter, UserauthState, USERAUTH_FEATURE_KEY } from "./userauth.slice";



const { selectAll, selectEntities } = userauthAdapter.getSelectors();

const getUserAuthState = (rootState: RootState): UserauthState =>
  rootState[USERAUTH_FEATURE_KEY];

const selectAllUserauth = createSelector(getUserAuthState, selectAll);

const selectUserauthEntities = createSelector(
    getUserAuthState,
    selectEntities
  );

const getUserData = (state:RootState) => {
 const userEntities =  getUserAuthState(state).entities
 const currentUser = userEntities[0]
 console.log(currentUser)
 return currentUser
}

const getUserAuthToken = (state:RootState) => {
    const userEntities =  getUserAuthState(state).entities
    const currentUser = userEntities[0]
    const currentUserToken = currentUser?.token
    return currentUserToken
}

export const userSelectors = {getUserAuthState,getUserData,getUserAuthToken}




