
import { createSlice } from "@reduxjs/toolkit";
import * as userThunks from "../api/userApi";

const initialState = {
    token: sessionStorage.getItem("userToken") || null,

    user: null,
    profile: null,

    responses: {},
    loading: {},
    errors: {},
};

const userSlice = createSlice({
    name: "user",
    initialState,

    reducers: {
        setCredentials: (state, action) => {
            const { token, user } = action.payload || {};

            state.token = token || null;

            if (user) {
                state.user = user;
                state.profile = user;
            }

            if (token) {
                sessionStorage.setItem("userToken", token);
            }
        },

        logout: (state) => {
            state.token = null;
            state.user = null;
            state.profile = null;
            state.responses = {};
            state.loading = {};
            state.errors = {};
            sessionStorage.removeItem("userToken");
        },

        clearUserError: (state, action) => {
            delete state.errors[action.payload];
        },

        clearUserResponse: (state, action) => {
            delete state.responses[action.payload];
        },
    },

    extraReducers: (builder) => {
        Object.values(userThunks)
            .filter(
                (thunk) =>
                    typeof thunk === "function" &&
                    thunk.pending &&
                    thunk.fulfilled &&
                    thunk.rejected
            )
            .forEach((thunk) => {
                const key = thunk.typePrefix.split("/").pop();

                builder
                    .addCase(thunk.pending, (state) => {
                        state.loading[key] = true;
                        state.errors[key] = null;
                    })

                    .addCase(thunk.fulfilled, (state, action) => {
                        state.loading[key] = false;
                        state.errors[key] = null;
                        state.responses[key] = action.payload;

                        if (key === "getProfile") {
                            state.profile = action.payload?.user || null;
                            state.user = action.payload?.user || state.user;
                        }

                        if (
                            key === "updateProfile" &&
                            action.payload?.user
                        ) {
                            state.profile = action.payload.user;
                            state.user = action.payload.user;
                        }

                        if (
                            key === "login" ||
                            key === "register"
                        ) {
                            const response = action.payload || {};
                            const token =
                                response.token ||
                                response.userToken ||
                                response.accessToken;

                            if (token) {
                                state.token = token;
                                sessionStorage.setItem("userToken", token);
                            }

                            if (response.user) {
                                state.user = response.user;
                                state.profile = response.user;
                            }
                        }
                    })

                    .addCase(thunk.rejected, (state, action) => {
                        state.loading[key] = false;
                        state.errors[key] =
                            action.payload?.message ||
                            action.error?.message ||
                            "Something Went Wrong";

                        state.responses[key] = null;
                    });
            });
    },
});

export const {
    setCredentials,
    logout,
    clearUserError,
    clearUserResponse,
} = userSlice.actions;

export default userSlice.reducer;
