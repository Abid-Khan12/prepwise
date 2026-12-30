"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { api } from "@/lib/axios-client";
import type { GetStudySetsInput } from "@/schema/study-set/get";

export type StudySetListItem = {
  id: string;
  title: string;
  courseCode: string | null;
  subject: string;
  mastery: number;
  pdfCount: number;
  updatedAt: string;
};

type StudySetsResponse = {
  studySets: StudySetListItem[];
  pagination: {
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

export function useStudySets(params: Omit<GetStudySetsInput, "limit">) {
  return useQuery({
    queryKey: ["study-sets", params],
    queryFn: async ({ signal }) => {
      const { data } = await api.get<StudySetsResponse>("/study-sets", {
        params,
        signal,
      });

      return data;
    },
    placeholderData: keepPreviousData,
  });
}
