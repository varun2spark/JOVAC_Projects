import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchFeedPosts = createAsyncThunk(
  'posts/fetchFeed',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/posts/feed');
      return data.posts;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load feed');
    }
  }
);

export const fetchExplorePosts = createAsyncThunk(
  'posts/fetchExplore',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/posts/explore');
      return data.posts;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load explore posts');
    }
  }
);

export const fetchUserPosts = createAsyncThunk(
  'posts/fetchUserPosts',
  async (userId, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/posts/user/${userId}`);
      return data.posts;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load user posts');
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/posts', payload);
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create post');
    }
  }
);

export const toggleLikePost = createAsyncThunk(
  'posts/toggleLike',
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/posts/${postId}/like`);
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to react to post');
    }
  }
);

export const addCommentToPost = createAsyncThunk(
  'posts/addComment',
  async ({ postId, text }, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/posts/${postId}/comments`, { text });
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add comment');
    }
  }
);

export const deleteCommentFromPost = createAsyncThunk(
  'posts/deleteComment',
  async ({ postId, commentId }, { rejectWithValue }) => {
    try {
      const { data } = await api.delete(`/posts/${postId}/comments/${commentId}`);
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete comment');
    }
  }
);

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (postId, { rejectWithValue }) => {
    try {
      await api.delete(`/posts/${postId}`);
      return postId;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete post');
    }
  }
);

const replacePostInLists = (state, updatedPost) => {
  const updateList = (list) =>
    list.map((item) => (item._id === updatedPost._id ? updatedPost : item));
  state.feedPosts = updateList(state.feedPosts);
  state.explorePosts = updateList(state.explorePosts);
  state.profilePosts = updateList(state.profilePosts);
};

const postSlice = createSlice({
  name: 'posts',
  initialState: {
    feedPosts: [],
    explorePosts: [],
    profilePosts: [],
    loadingFeed: false,
    loadingExplore: false,
    loadingProfilePosts: false,
    creatingPost: false,
    error: null,
  },
  reducers: {
    clearPostState: (state) => {
      state.feedPosts = [];
      state.explorePosts = [];
      state.profilePosts = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeedPosts.pending, (state) => {
        state.loadingFeed = true;
      })
      .addCase(fetchFeedPosts.fulfilled, (state, action) => {
        state.loadingFeed = false;
        state.feedPosts = action.payload;
      })
      .addCase(fetchFeedPosts.rejected, (state, action) => {
        state.loadingFeed = false;
        state.error = action.payload;
      })
      .addCase(fetchExplorePosts.pending, (state) => {
        state.loadingExplore = true;
      })
      .addCase(fetchExplorePosts.fulfilled, (state, action) => {
        state.loadingExplore = false;
        state.explorePosts = action.payload;
      })
      .addCase(fetchExplorePosts.rejected, (state, action) => {
        state.loadingExplore = false;
        state.error = action.payload;
      })
      .addCase(fetchUserPosts.pending, (state) => {
        state.loadingProfilePosts = true;
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.loadingProfilePosts = false;
        state.profilePosts = action.payload;
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.loadingProfilePosts = false;
        state.error = action.payload;
      })
      .addCase(createPost.pending, (state) => {
        state.creatingPost = true;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.creatingPost = false;
        state.feedPosts = [action.payload, ...state.feedPosts];
        state.explorePosts = [action.payload, ...state.explorePosts];
        state.profilePosts = [action.payload, ...state.profilePosts];
      })
      .addCase(createPost.rejected, (state, action) => {
        state.creatingPost = false;
        state.error = action.payload;
      })
      .addCase(toggleLikePost.fulfilled, (state, action) => {
        replacePostInLists(state, action.payload);
      })
      .addCase(addCommentToPost.fulfilled, (state, action) => {
        replacePostInLists(state, action.payload);
      })
      .addCase(deleteCommentFromPost.fulfilled, (state, action) => {
        replacePostInLists(state, action.payload);
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.feedPosts = state.feedPosts.filter((p) => p._id !== deletedId);
        state.explorePosts = state.explorePosts.filter((p) => p._id !== deletedId);
        state.profilePosts = state.profilePosts.filter((p) => p._id !== deletedId);
      });
  },
});

export const { clearPostState } = postSlice.actions;
export default postSlice.reducer;
