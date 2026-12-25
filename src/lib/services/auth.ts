// Typed auth service stubs for future backend integration.

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  major: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (payload.email.toLowerCase().includes("error")) {
    return {
      success: false,
      message: "Invalid email or password. Please try again.",
    };
  }

  return {
    success: true,
    message: "Signed in successfully. Redirecting to your workspace.",
  };
}

export async function registerUser(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (payload.email.toLowerCase().includes("taken")) {
    return {
      success: false,
      message: "This email is already registered. Try signing in instead.",
    };
  }

  return {
    success: true,
    message: "Account created! Welcome to PrepWise.",
  };
}
