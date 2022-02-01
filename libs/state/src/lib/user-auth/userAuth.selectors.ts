import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { RootState } from "./interface";
import { userauthAdapter, UserauthState, USERAUTH_FEATURE_KEY } from "./userauth.slice";



const { selectAll, selectEntities } = userauthAdapter.getSelectors();

const getUserAuthState = (rootState: RootState): UserauthState =>
  rootState.userAuth;

const selectAllUserauth = createSelector(getUserAuthState, selectAll);

export const selectUserauthEntities = createSelector(
    getUserAuthState,
    selectEntities
  );

const getUserData = (state:RootState) => {
 const user =  getUserAuthState(state)
 const currentUser = user.entities[user.ids[0]]
 console.log(currentUser)
 return currentUser
}

const getUserAuthToken = (state:RootState) => {
    const user =  getUserAuthState(state)
    const currentUser = user.entities[user.ids[0]]
    const currentUserToken = currentUser?.token
    return currentUserToken
}

export const userSelectors = {getUserAuthState,getUserData,getUserAuthToken}




