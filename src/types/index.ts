import { z } from 'zod'

// Auth - Users

export const authSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    current_password: z.string(),
    password: z.string,
    password_confirmation: z.string(),
    token: z.string()
})

export type AuthType = z.infer<typeof authSchema>
export type UserLoginFormType = Pick<AuthType, 'email' | 'password'>
export type UserRegistrationFormType = Pick<AuthType, 'email' | 'password' | 'password_confirmation' | 'name'>
export type ConfirmTokenType = Pick<AuthType, 'token'>
export type RequestConfirmationCodeFormType = Pick<AuthType, 'email'>
export type ForgotPasswordFormType = Pick<AuthType, 'email'>
export type UpdateCurrentUserPasswordFormType = Pick<AuthType, 'current_password' | 'password' | 'password_confirmation'>
export type NewPasswordFormType = Pick<AuthType, 'password' | 'password_confirmation'>
export type checkPasswordFormType = Pick<AuthType, 'password'>



// Users 

export const userSchema = authSchema.pick({
    name: true,
    email: true
}).extend({
    _id: z.string()
})

export type UserType = z.infer<typeof userSchema>
export type UserProfileFormType = Pick<UserType, 'name' | 'email'>

//Notes

export const noteSchema = z.object({
    _id: z.string(),
    content: z.string(),
    createdBy: userSchema,
    task: z.string(),
    createdAt: z.string()
})

export type NoteType = z.infer<typeof noteSchema>
export type NoteFormDataType = Pick<NoteType, 'content'>



// TASK
export const taskStatusSchema = z.enum(["pending", "onHold", "inProgress", "underReview", "completed"])

export type TaskStatusType = z.infer<typeof taskStatusSchema>

export const taskSchema = z.object({
    _id: z.string(),
    taskName: z.string(),
    taskDescription: z.string(),
    project: z.string(),
    taskStatus: taskStatusSchema,
    createdAt: z.string(),
    updatedAt: z.string(),
    completedBy: z.array(z.object({
        _id: z.string(),
        user: userSchema,
        taskStatus: taskStatusSchema
    })),
    notes: z.array(noteSchema.extend({
        createdBy: userSchema
    }))
})


export const taskProjectSchema = taskSchema.pick({
    _id: true,
    taskName: true,
    taskDescription: true,
    taskStatus: true
})

export type TaskType = z.infer<typeof taskSchema>
export type TaskFormData = Pick<TaskType, 'taskName' | 'taskDescription'>
export type TaskProjectType = z.infer<typeof taskProjectSchema>



// PROJECTS

export const projectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    projectDescription: z.string(),
    manager: userSchema.shape._id,
    tasks: z.array(taskProjectSchema),
    team: z.array(z.string()),
})

export const editProjectSchema = projectSchema.pick({
    projectName: true,
    clientName: true,
    projectDescription: true,
})

export const dashBoardSchema = z.array(
    projectSchema.pick({
        _id: true,
        projectName: true,
        clientName: true,
        projectDescription: true,
        manager: true
    })
)
export type ProjectType = z.infer<typeof projectSchema>
export type ProjectFormType = Pick<ProjectType, 'projectName' | 'clientName' | 'projectDescription'>

// team

export const teamMemberSchema = userSchema.pick({
    name: true,
    email: true,
    _id: true

})

export const teamMembersSchema = z.array(teamMemberSchema)
export type TeamMemberType = z.infer<typeof teamMemberSchema>
export type TeamMemberFormType = Pick<TeamMemberType, 'email'>