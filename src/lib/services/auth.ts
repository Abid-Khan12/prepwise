// Typed auth service stubs for future backend integration.

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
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

export async function registerWithEmail(
  _payload: RegisterPayload,
): Promise<AuthResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 800));
  return {
    success: true,
    message: "Account created successfully.",
  };
}
