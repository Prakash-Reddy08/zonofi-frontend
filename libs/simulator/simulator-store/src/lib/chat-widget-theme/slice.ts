import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ChatWidgetThemeModel } from './model';

export const CHAT_WIDGET_THEME_KEY = 'chatWidgetTheme';

export interface ChatWidgetThemeState {
  theme: ChatWidgetThemeModel;
}

export const initialChatWidgetThemeState: ChatWidgetThemeState = {
  theme: {
    branding: {
      primaryColor: '#1DAB62',
      homeScreenLogo: '',
      launcherLogo: '',
      headerBackground: '',
    },
    colors: {
      senderTextColor: '#FFFFFF',
      receiverTextColor: '#595959',
      chatBackgroundColor: '#FFFFFF',
      inputTextAreaBackgroundColor: '#F5F5F5',
    },
  },
};

export const chatWidgetThemeSlice = createSlice({
  name: CHAT_WIDGET_THEME_KEY,
  initialState: initialChatWidgetThemeState,
  reducers: {
    updateTheme(state, action: PayloadAction<ChatWidgetThemeModel>) {
      state.theme = action.payload;
    },
  },
});

export const chatWidgetThemeReducer = chatWidgetThemeSlice.reducer;

export const { updateTheme } = chatWidgetThemeSlice.actions;

export const getChatWidgetThemeSliceState = (
  rootState: RootState
): ChatWidgetThemeState => rootState[CHAT_WIDGET_THEME_KEY];

export const getChatWidgetTheme = createSelector(
  getChatWidgetThemeSliceState,
  (state) => state.theme
);
