import { isAxiosError } from "axios";
import { userSchema, type checkPasswordFormType, type ConfirmTokenType, type ForgotPasswordFormType, type NewPasswordFormType, type RequestConfirmationCodeFormType, type UserLoginFormType, type UserRegistrationFormType } from "../types";
import api from "@/lib/axios";

export async function createAccount(formData: UserRegistrationFormType) {
    try {
        const { data } = await api.post<string>(`/auth/create-account`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function confirmAccount(formData: ConfirmTokenType) {
    try {
        const { data } = await api.post<string>(`/auth/confirm-account`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function requestConfirmationCode(formData: RequestConfirmationCodeFormType) {
    try {
        const { data } = await api.post<string>(`/auth/request-code`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function authenticUser(formData: UserLoginFormType) {
    try {
        const { data } = await api.post<string>(`/auth/login`, formData)
        localStorage.setItem('AUTH_TOKEN', data)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function forgotPassword(formData: ForgotPasswordFormType) {
    try {
        const { data } = await api.post<string>(`/auth/forgot-password`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function validateToken(formData: ConfirmTokenType) {
    try {
        const { data } = await api.post<string>(`/auth/validate-token`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function updatePasswordWithToken({ formData, token }: { formData: NewPasswordFormType, token: ConfirmTokenType['token'] }) {
    try {
        const { data } = await api.post<string>(`/auth/update-password/${token}`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export async function getUser() {
    try {
        const { data } = await api<string>(`/auth/user`)
        const response = userSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function checkPassword(formData: checkPasswordFormType) {
    try {
        const { data } = await api.post<string>(`/auth/check-password`, formData)
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}