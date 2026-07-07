import { apiRequest } from "./client";
import type { RegisterInput, User, UserWithApiKey } from "./types";

export const usersApi = {
  register(input: RegisterInput): Promise<UserWithApiKey> {
    return apiRequest<UserWithApiKey>("/users", { method: "POST", body: input, skipAuth: true });
  },

  me(): Promise<User> {
    return apiRequest<User>("/users/me");
  },
};
