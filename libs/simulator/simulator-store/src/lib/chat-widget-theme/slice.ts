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
      homeScreenLogo:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPoSURBVHgBxZlLTBNBGMe/EgOEYCAKEbywXIAQCSTWoF5aLiqJjxhMTDwgJ6MHhcSLF1IeFy8E5CLxAjYxhkRMfCQEL7QeNIQSIAqCl24Pgi8svqpwGec/3S3b0HZn67b9JV/30ensf75vvm+mrYPShDHm5ocmbi7tWKoZ2OSmarbIzedwOHyUabioUm4ebmFmnSC3UW4K2Y0mbJDZx6htQnlHnSw9j5kR5NZB/wOz12vJGCSrsGhIp1n2mMczrQicZ9lnOpGWvATi4PImyj5uZhZu3qCD5Z4uoyaHQZzCD3CzQrkFRb6aF3Yc40LsodyLA0gWT9wdeI/ZzOcfYbb0IRi7XloLinsWEFmte9BDNtP/3EsBdTV2/W4tRP3P7lNk669sF2Iu6gLdZDPlxSXkf78YE4RzUFRQKNtFJ14cLLormU7VMrTxiX5vm4+8vrIq7np5PRR3rew7YEUgaNlDEt6bVVdoYs6fsk1rQ3NMIEI7MecjlQ/MSPneUmo77CJXTSNJ0oQQm7Y26xDhbD3ULM4xkIEX47vEgS8/N2nE94S8r6dIEjc8qJi1wsidVbWkfos+NLL1hyLbW7H3WxuOijahjY/0SPM0RF91n6P6g4qYh7OhFfK+mhKfm3wzQ1X7K2Q82Yg5GKadnbAUyEZ9fkHI8CUxn2lgapwCoVVxr/vMZSHayPK6yj/rFecQeLvtitmjNvOsikM2Gid/m9MVJwA4q+t2iQP1lUpsnsLbCLkJpXvIIsZkgadcNTv7Cj3s8E6EZ30f9xaSJxBcoa+/vvOQn6UyCNcGGJGoDBCIYUh5Ed4zjrr9+Km494vyC4RItCnKL6RrXBCOR/j8xT0h3FCoy4tNHytCbOpngI6N3nMqddxq49rgHnipFWgIQqhR+6rKKoRIzNGouBKZmqhC4AJJMPl2Js578BYyFob5BC7wGof7aNfHlzpje5xj+dMxzt0UhJDFWPNSbhTR+a3H95Kuo5j4yFrgX12gEf/T2HvwYPfpdiFOF4xijcFI0Cu11KG46mtpMiBQz1AIgWcDfAXCnEQo9cG1HzspEkeSFrFhNauFd7lAMxQ+3xI9GGJvPBwWob954qIo3JKofNNaTZrAHpZBrj8YsroXBKPQpnsQ3gtThoAXExVuE7DtF1lM2v7/DmWINMSNQRxOjF+a0EuQLC59GUAlJIcmMPalSfNiL+WeXl1cQrgnh1juGCIZWHZ/l9GZT6QlL4nG8yS5BNqEj1sLWYVlJ9xyYU0hEr/XBJn9oHJ3kR2w6C8PY8w+EBn7y5lBaJBZBx7rsSrMQWnCorsgGL6aKZoZ/4aAIdGwy11I92+If1z1qsEK8xTQAAAAAElFTkSuQmCC',
      launcherLogo: '',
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
