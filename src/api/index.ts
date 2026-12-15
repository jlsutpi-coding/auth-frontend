import axios from "axios";
import type { User } from "../contexts/AuthContext";

const API_URL = "http://localhost:3000";

// login
export const login = async (
  identifier: string,
  password: string,
): Promise<User | null> => {
  try {
    const response = await fetch(`${API_URL}/api/login`);
    const data = await response.json();
    return data;
  } catch (error) {
    return null;
  }
};
