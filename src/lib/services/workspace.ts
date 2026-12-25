// Typed workspace service stubs for future backend integration.

export interface WorkspaceServiceResponse {
  success: boolean;
  message: string;
}

export async function processPdfUploadRequest(
  fileName: string,
): Promise<WorkspaceServiceResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    success: true,
    message: `Indexed "${fileName}" and added to AI context.`,
  };
}

export async function sendTutorMessageRequest(
  _studySetId: string,
  _prompt: string,
): Promise<WorkspaceServiceResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    success: true,
    message: "Reply generated.",
  };
}

export async function generateQuizRequest(
  _studySetId: string,
  count: number,
): Promise<WorkspaceServiceResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    success: true,
    message: `Generated a ${count}-question practice quiz.`,
  };
}
