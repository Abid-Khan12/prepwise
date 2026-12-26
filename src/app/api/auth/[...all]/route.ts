import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/server/configs/auth";

export const { POST, GET } = toNextJsHandler(auth);
