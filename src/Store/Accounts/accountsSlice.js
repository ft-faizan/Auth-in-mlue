import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchAccounts,
  createAccount,
  updateAccountFirestore,
  deleteAccountFirestore,
} from "../../Firebase/accountService.js";


export const fetchAccountsAsync = createAsyncThunk(
  "accounts/fetchAccounts",
  async (uid, thunkAPI) => {
    try {
      const data = await fetchAccounts(uid);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const createAccountAsync = createAsyncThunk(
  "accounts/createAccount",
  async ({ uid, accountData }, thunkAPI) => {
    try {
      const id = await createAccount(uid, accountData);
      return { id, ...accountData };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateAccountAsync = createAsyncThunk(
  "accounts/updateAccount",
  async ({ uid, accountId, data }, thunkAPI) => {
    try {
      await updateAccountFirestore(uid, accountId, data);
      return { accountId, data };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteAccountAsync = createAsyncThunk(
  "accounts/deleteAccount",
  async ({ uid, accountId }, thunkAPI) => {
    try {
      await deleteAccountFirestore(uid, accountId);
      return accountId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);



const initialState = {
  accounts: [],
  loading: false,
  error: null,
};



const accountsSlice = createSlice({
  name: "accounts",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

     
      .addCase(fetchAccountsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAccountsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.accounts = action.payload;
      })
      .addCase(fetchAccountsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(createAccountAsync.fulfilled, (state, action) => {
        state.accounts.push(action.payload);
      })

        
      .addCase(updateAccountAsync.fulfilled, (state, action) => {
        const { accountId, data } = action.payload;

        const account = state.accounts.find(
          (acc) => acc.id === accountId
        );

        if (account) {
          Object.assign(account, data);
        }
      })

         
      .addCase(deleteAccountAsync.fulfilled, (state, action) => {
        state.accounts = state.accounts.filter(
          (acc) => acc.id !== action.payload
        );
      });
  },
});

export default accountsSlice.reducer;