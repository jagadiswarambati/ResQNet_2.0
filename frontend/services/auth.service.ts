import type { UserRole } from "@/contexts/AuthContext";

// ---------------------------------------------
// Request Types
// ---------------------------------------------

export type LoginRequest = {
  email: string;
  password: string;
};

export type CitizenRegisterRequest = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

export type VolunteerRegisterRequest = {
  name: string;
  email: string;
  phone: string;
  skill: string;
  availability: string;
  password: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

// ---------------------------------------------
// Response Types
// ---------------------------------------------

export type AuthUserResponse = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type AuthResponse = {
  user: AuthUserResponse;
  accessToken: string;
};

export type MessageResponse = {
  message: string;
};

// ---------------------------------------------
// Auth Service
// ---------------------------------------------

export async function loginUser(
  _data: LoginRequest
): Promise<AuthResponse> {
  throw new Error(
    "Login API is not connected yet."
  );
}

export async function registerCitizen(
  _data: CitizenRegisterRequest
): Promise<AuthResponse> {
  throw new Error(
    "Citizen registration API is not connected yet."
  );
}

export async function registerVolunteer(
  _data: VolunteerRegisterRequest
): Promise<AuthResponse> {
  throw new Error(
    "Volunteer registration API is not connected yet."
  );
}

export async function requestPasswordReset(
  _data: ForgotPasswordRequest
): Promise<MessageResponse> {
  throw new Error(
    "Password reset API is not connected yet."
  );
}