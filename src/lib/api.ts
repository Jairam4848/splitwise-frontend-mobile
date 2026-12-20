import { z } from "zod";
import { roomSchema, userSchema } from "@/lib/validation";
import { useAuthStore } from "@/store/authStore";

const baseUrl = (
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api"
).replace(/\/+$/, "");
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public fields?: Record<string, string>,
  ) {
    super(message);
  }
}
export async function apiRequest(
  path: string,
  method = "GET",
  body?: unknown,
  token = useAuthStore.getState().token,
) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(baseUrl + path, {
      method,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = response.status === 204 ? null : await response.json();
    if (!response.ok)
      throw new ApiError(
        data?.message || "Request failed. Please try again.",
        response.status,
        data?.fields,
      );
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new Error(
      "Cannot reach the API. Check that the backend is running and EXPO_PUBLIC_API_URL is correct.",
    );
  } finally {
    clearTimeout(timeout);
  }
}
const sessionSchema = z.object({
  user: userSchema,
  token: z.string().regex(/^[a-f0-9]{64}$/),
  expiresAt: z.iso.datetime(),
});
export const authApi = {
  login: async (input: { email: string; password: string }) =>
    sessionSchema.parse(await apiRequest("/auth/login", "POST", input, null)),
  signup: async (input: { name: string; email: string; password: string }) =>
    sessionSchema.parse(await apiRequest("/auth/signup", "POST", input, null)),
  logout: async () => {
    try {
      await apiRequest("/auth/logout", "POST");
    } catch (error) {
      if (!(error instanceof ApiError && error.status === 401)) throw error;
    }
  },
};
export const roomsApi = {
  list: async (token: string) =>
    z
      .object({ rooms: z.array(roomSchema) })
      .parse(await apiRequest("/rooms", "GET", undefined, token)).rooms,
  create: async (input: {
    name: string;
    currency: string;
    ownerName: string;
  }) =>
    z
      .object({ room: roomSchema })
      .parse(await apiRequest("/rooms", "POST", input)).room,
};
