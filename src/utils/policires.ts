import type { ProjectType, TeamMemberType } from "../types"

export const isManager = (managerId: ProjectType['_id'], userId: TeamMemberType['_id']) => managerId === userId
