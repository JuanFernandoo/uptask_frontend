import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { taskSchema, type ProjectType, type TaskFormData, type TaskType } from "../types";

type taskServiceType = {
    formData: TaskFormData,
    projectId: ProjectType['_id']
    taskId: TaskType['_id']
    taskStatus: TaskType['taskStatus']
}

export async function createTask({ formData, projectId }: Pick<taskServiceType, 'formData' | 'projectId'>) {
    try {
        const { data } = await api.post<string>(`/projects/${projectId}/tasks`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function getTaskById({ projectId, taskId }: Pick<taskServiceType, 'projectId' | 'taskId'>) {
    try {
        const { data } = await api(`/projects/${projectId}/tasks/${taskId}`)
        const response = taskSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function putTask({ projectId, taskId, formData }: Pick<taskServiceType, 'projectId' | 'taskId' | 'formData'>) {
    try {
        const { data } = await api.put(`/projects/${projectId}/tasks/${taskId}`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function deleteTask({ projectId, taskId }: Pick<taskServiceType, 'projectId' | 'taskId'>) {
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}/tasks/${taskId}`)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function putTaskStatus({ projectId, taskId, taskStatus }: Pick<taskServiceType, 'projectId' | 'taskId' | 'taskStatus'>) {
    try {
        const { data } = await api.put<string>(`/projects/${projectId}/tasks/${taskId}/status`, { taskStatus })
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}