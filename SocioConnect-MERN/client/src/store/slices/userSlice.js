import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchSuggestedUsers = createAsyncThunk(
  'users/fetchSuggested',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/users/suggested');
      return data.users;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch suggested users');
    }
  }
);

export const fetchUserProfile = createAsyncThunk(
  'users/fetchProfile',
  async (idOrUsername, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/users/${idOrUsername}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'User profile not found');
    }
  }
);

export const searchUsers = createAsyncThunk(
  'users/search',
  async (query, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/users/search?q=${encodeURIComponent(query)}`);
      return data.users;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Search failed');
    }
  }
);

export const toggleFollowUser = createAsyncThunk(
  'users/toggleFollow',
  async (targetUserId, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/users/${targetUserId}/follow`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update follow status');
    }
  }
);

const userSlice = createSlice({
  name: 'users',
  initialState: {
    suggestedUsers: [],
    profileUser: null,
    profilePostsCount: 0,
    searchResults: [],
    loadingSuggested: false,
    loadingProfile: false,
    followLoadingIds: [],
    profileError: null,
  },
  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    syncOwnProfile: (state, action) => {
      if (state.profileUser && state.profileUser._id === action.payload._id) {
        state.profileUser = {
          ...state.profileUser,
          ...action.payload,
        };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuggestedUsers.pending, (state) => {
        state.loadingSuggested = true;
      })
      .addCase(fetchSuggestedUsers.fulfilled, (state, action) => {
        state.loadingSuggested = false;
        state.suggestedUsers = action.payload;
      })
      .addCase(fetchSuggestedUsers.rejected, (state) => {
        state.loadingSuggested = false;
      })
      .addCase(fetchUserProfile.pending, (state) => {
        state.loadingProfile = true;
        state.profileError = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loadingProfile = false;
        state.profileUser = action.payload.user;
        state.profilePostsCount = action.payload.postsCount;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loadingProfile = false;
        state.profileError = action.payload;
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.searchResults = action.payload;
      })
      .addCase(toggleFollowUser.pending, (state, action) => {
        state.followLoadingIds.push(action.meta.arg);
      })
      .addCase(toggleFollowUser.fulfilled, (state, action) => {
        const target = action.payload.targetUser;
        state.followLoadingIds = state.followLoadingIds.filter((id) => id !== target._id);
        if (state.profileUser && state.profileUser._id === target._id) {
          state.profileUser = target;
        }
        state.suggestedUsers = state.suggestedUsers.map((u) =>
          u._id === target._id ? { ...u, followers: target.followers.map((f) => f._id || f) } : u
        );
      })
      .addCase(toggleFollowUser.rejected, (state, action) => {
        state.followLoadingIds = state.followLoadingIds.filter((id) => id !== action.meta.arg);
      });
  },
});

export const { clearSearchResults, syncOwnProfile } = userSlice.actions;
export default userSlice.reducer;
