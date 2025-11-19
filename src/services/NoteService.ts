import { isAxiosError } from "axios";
import type { NoteFormDataType, NoteType, ProjectType, TaskType } from "../types";
import api from "@/lib/axios";

type NoteServiceType = {
    formData: NoteFormDataType
    projectId: ProjectType['_id']
    taskId: TaskType['_id']
    noteId: NoteType['_id']
}

export async function createNote({ projectId, taskId, formData }: Pick<NoteServiceType, 'formData' | 'projectId' | 'taskId'>) {
    try {
        const { data } = await api.post(`/projects/${projectId}/tasks/${taskId}/notes`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}


export async function deleteNote({ projectId, taskId, noteId }: Pick<NoteServiceType, 'projectId' | 'taskId' | 'noteId'>) {
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}/tasks/${taskId}/notes/${noteId}`)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}