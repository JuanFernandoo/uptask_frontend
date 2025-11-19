import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { teamMembersSchema, type ProjectType, type TeamMemberFormType, type TeamMemberType } from "../types";

export async function findUserByEmail({ projectId, formData }: { projectId: ProjectType['_id'], formData: TeamMemberFormType }) {
    try {
        const { data } = await api.post(`/projects/${projectId}/team/find`, formData)
        console.log(data)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}

export async function addUserToProject({ projectId, id }: { projectId: ProjectType['_id'], id: TeamMemberType['_id'] }) {
    try {
        const { data } = await api.post<string>(`/projects/${projectId}/team`, { id })
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}

export async function removeUserFromProject({ projectId, userId }: { projectId: ProjectType['_id'], userId: TeamMemberType['_id'] }) {
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}/team/${userId}`)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}

export async function getProjectTeam(projectId: ProjectType['_id']) {
    try {
        const { data } = await api.get(`/projects/${projectId}/team`)
        const response = teamMembersSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}