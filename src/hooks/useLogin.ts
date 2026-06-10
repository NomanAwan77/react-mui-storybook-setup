import axios from "axios";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth/login";
import { useUserContext } from "../context/userContext";
import type { LoginFormValues } from "../schema/authSchema";
import {
  LOGIN_FAILED_MESSAGE,
  LOGIN_SUCCESS_MESSAGE,
} from "../utills/constantMessages";
import ROUTES from "../utills/routesConstant";
import toastHelper from "../utills/toastifyHelper";

const getLoginErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || LOGIN_FAILED_MESSAGE;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return LOGIN_FAILED_MESSAGE;
};

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setToken } = useUserContext();

  const handleLogin = useCallback(
    async (data: LoginFormValues) => {
      console.log("Login data:", data); // Debugging log
      // if (!data.location) {
      //   toastHelper.error(SELECT_LOCATION_REQUIRED_MESSAGE);
      //   return;
      // }

      try {
        setIsLoading(true);

        const result = await login({
          locationId: "106",
          username: data.email,
          password: data.password,
        });

        if (!result.success || !result.token) {
          throw new Error(result.message || LOGIN_FAILED_MESSAGE);
        }

        setToken(result.token);
        toastHelper.success(result.message || LOGIN_SUCCESS_MESSAGE);
        navigate(ROUTES.DASHBOARD);
      } catch (err) {
        toastHelper.error(getLoginErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    },
    [navigate, setToken]
  );

  return {
    handleLogin,
    isLoading,
  };
};
