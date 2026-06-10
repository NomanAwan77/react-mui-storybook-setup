import { api } from "../http";
import { LOGIN_ENDPOINT } from "../../utills/endpointsConstant";

export interface LoginRequest {
  locationId: string;
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
}

export const login = async ({
  locationId,
  username,
  password,
}: LoginRequest): Promise<LoginResponse> => {
  return api.post<LoginResponse>(
    `${LOGIN_ENDPOINT}/${locationId}`,
    { username, password },
    { skipErrorToast: true }
  );
};
