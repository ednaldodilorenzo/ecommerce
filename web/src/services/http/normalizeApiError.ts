import axios from "axios";
import { ApiError } from "./ApiError";
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (!axios.isAxiosError(error))
    return new ApiError("An unexpected error occurred.");
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT")
    return new ApiError(
      "The request timed out. Please try again.",
      undefined,
      error.code,
    );
  const status = error.response?.status;
  const message =
    status === 401
      ? "Please sign in to continue."
      : status === 403
        ? "You do not have permission to access this resource."
        : status === 404
          ? "The requested resource was not found."
          : status && status >= 500
            ? "The service is temporarily unavailable. Please try again."
            : error.response
              ? "The request could not be completed."
              : "Could not connect to the service. Check your connection and try again.";
  return new ApiError(message, status, error.code);
}
