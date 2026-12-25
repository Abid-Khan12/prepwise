// Typed study-set service stubs for future backend integration.

export interface StudySetServiceResponse {
  success: boolean;
  message: string;
}

export interface CreateStudySetPayload {
  title: string;
  courseCode: string;
  subject: string;
}

export async function createStudySetRequest(
  payload: CreateStudySetPayload,
): Promise<StudySetServiceResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 400));
  return {
    success: true,
    message: `Created "${payload.title.trim()}".`,
  };
}

export async function renameStudySetRequest(
  _studySetId: string,
  newTitle: string,
): Promise<StudySetServiceResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 300));
  return {
    success: true,
    message: `Renamed to "${newTitle.trim()}".`,
  };
}

export async function deleteStudySetRequest(
  _studySetId: string,
  title: string,
): Promise<StudySetServiceResponse> {
  // TODO: connect backend
  await new Promise((resolve) => setTimeout(resolve, 300));
  return {
    success: true,
    message: `Deleted "${title}".`,
  };
}
