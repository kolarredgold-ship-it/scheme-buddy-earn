/** Read only our safe public error message, never display raw provider bodies. */
export async function functionError(error: unknown): Promise<Error> {
  if (error && typeof error === "object" && "context" in error && error.context instanceof Response) {
    try {
      const body: unknown = await error.context.clone().json();
      if (body && typeof body === "object" && "error" in body && typeof body.error === "string") {
        return new Error(body.error);
      }
    } catch {
      // A network/proxy response may not contain JSON.
    }
  }
  return error instanceof Error ? error : new Error("Could not complete the request. Please try again later.");
}