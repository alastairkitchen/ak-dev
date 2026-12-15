import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from ".";
import type {
  ContentEntries,
  ContentId,
} from "@/features/content/content-sources";

export interface ContentState {
  entries: ContentEntries;
}

const initialState: ContentState = {
  entries: {},
};

export const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    setContent: (state, action: PayloadAction<ContentEntries>) => {
      state.entries = action.payload;
    },
  },
});

export const { setContent } = contentSlice.actions;

export const contentEntriesSelector: (state: RootState) => ContentEntries = (
  state,
) => state.content.entries;

export const contentByIdSelector: (
  id: ContentId,
) => (state: RootState) => string | undefined = (id) => (state) =>
  state.content.entries[id];

export default contentSlice.reducer;
