import axios, { isAxiosError } from "axios";
import type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "../schemas/auth.schema";
import type { ApiResponse } from "../types/api.type";

const API_URL = "http://localhost:3000";

axios.defaults.withCredentials = true;

// login
export const loginHandler = async (
  payload: LoginPayload,
): Promise<ApiResponse<AuthUser>> => {
  try {
    const response = await axios.post<ApiResponse<AuthUser>>(
      `${API_URL}/api/auth/login`,
      payload,
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<ApiResponse>(error)) {
      const serverMessage = error.response?.data?.msg ?? error.message;
      if (serverMessage) {
        return {
          ok: false,
          msg: serverMessage,
        };
      }
    }
    return {
      ok: false,
      msg: "Something went wrong",
    };
  }
};

// register
export const registerHandler = async (
  payload: RegisterPayload,
): Promise<ApiResponse<undefined>> => {
  const { confirmPassword, ...data } = payload;

  try {
    const res = await axios.post<ApiResponse<undefined>>(
      `${API_URL}/api/auth/register`,
      data,
    );

    return res.data;
  } catch (error) {
    if (axios.isAxiosError<ApiResponse>(error)) {
      return {
        ok: false,
        msg: error.response?.data.msg ?? error.message,
      };
    }
    return {
      ok: false,
      msg: "Something went wrong.",
    };
  }
};

// check auth status
export const getAuthStatus = async (): Promise<ApiResponse<AuthUser>> => {
  try {
    const response = await axios.get<ApiResponse<AuthUser>>(
      `${API_URL}/api/auth/status`,
    );

    return response.data;
  } catch (error) {
    if (
      axios.isAxiosError<ApiResponse>(error) &&
      error.response?.status === 401
    ) {
      return {
        ok: false,
        msg: "User is not authenticated.",
      };
    }
    return {
      ok: false,
      msg: "Unstable to check the session.",
    };
  }
};

// logout
export const logoutHandler = async (): Promise<ApiResponse> => {
  try {
    const response = await axios.post(`${API_URL}/api/auth/logout`);
    return response.data;
  } catch (err) {
    if (isAxiosError<ApiResponse>(err)) {
      const errMessage = err.response?.data.msg ?? err.message;
      return {
        ok: false,
        msg: errMessage,
      };
    }
    return {
      ok: false,
      msg: "Something went wrong",
    };
  }
};

export const getUsers = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/users`);
    return response.data;
  } catch (err) {
    console.error("Error in get Users", err);
  }
};

export const testApi = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};
