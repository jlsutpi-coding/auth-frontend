import axios from "axios";
import type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "../schemas/auth.schema";
import type { ApiResponse } from "../types/api.type";

const API_URL = "http://localhost:3000";

// login
export const loginHandler = async (
  payload: LoginPayload,
): Promise<ApiResponse<AuthUser>> => {
  try {
    const response = await axios.post<ApiResponse<AuthUser>>(
      `${API_URL}/api/auth/login`,
      payload,
      {
        withCredentials: true,
      },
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
