import BaseService from "./baseService";
import { api } from "./http/api";
import type { CustomerProfile } from "../model/CustomerProfile";
import { ApiError } from "./http/ApiError";
import { getAuthSnapshot } from "../features/auth/authSession";
import { env } from "../config/env";

class CustomerService extends BaseService {
  constructor() {
    super("/customer");
  }

  public async getMyProfile(signal: AbortSignal): Promise<CustomerProfile> {
    const user = getAuthSnapshot().user;
    if (!user) throw new ApiError("Please sign in to continue.", 401);
    if (env.authMode === "demo")
      return { name: user.name, email: user.email, cpf: "", phone: "" };
    try {
      const { data } = await api.get<CustomerProfile>(
        `${this.baseUri}/v1/customer/me`,
        {
          signal,
          requireAuth: true,
        },
      );
      return data;
    } catch (error: ApiError | unknown) {
      if (error instanceof ApiError) {
        if (error.status === 404) {
          return { name: user.name, email: user.email, cpf: "", phone: "" };
        }
      }
      throw new ApiError("Failed to fetch profile.", 500);
    }
  }

  public async saveMyProfile(
    values: CustomerProfile,
    signal: AbortSignal,
  ): Promise<CustomerProfile> {
    if (!getAuthSnapshot().user)
      throw new ApiError("Please sign in to continue.", 401);
    return api
      .post<CustomerProfile>(`${this.baseUri}/v1/customer/register`, values, {
        signal,
        requireAuth: true,
      })
      .then((response) => response.data);
  }
}

export const customerService = new CustomerService();
