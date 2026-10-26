import { AxiosError } from "axios";

// ApiResponse from Backend
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  errorCode?: string;
  data?: T;
  timestamp: string;
}

// Normalized Axios from Axios
export type ApiError = AxiosError<ApiResponse>;
