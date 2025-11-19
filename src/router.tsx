import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import DashboardView from "@/views/projects/DashboardView";
import CreateProjectView from "./views/projects/CreateProjectView";
import EditProjectView from "./views/projects/EditProjectView";
import AuthLayout from "./layouts/AuthLayout";
import ProjectDetailsView from "./views/projects/ProjectDetailsView";
import LoginView from "./views/auth/LoginView";
import RegisterView from "./views/auth/RegisterView";
import ConfirmAccount from "./views/auth/ConfirmAccountView";
import RequestNewCodeView from "./views/auth/RequestNewCodeView";
import ForgotPassword from "./views/auth/ForgotPasswordView";
import NewPasswordView from "./views/auth/NewPasswordView";
import ProjectTeamView from "./views/projects/ProjectTeamView";
import ProfileView from "./views/profile/ProfileView";
import ChangePasswordView from "./views/profile/ChangePasswordView";
import ProfileLayout from "./layouts/ProfileLayout";
import NotFound from "./views/404/NotFound";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<DashboardView />} index />
                    <Route path="/projects/create" element={<CreateProjectView />} index />
                    <Route path="/projects/:projectId" element={<ProjectDetailsView />} index />
                    <Route path="/projects/:projectId/edit" element={<EditProjectView />} index />
                    <Route path="/projects/:projectId/team" element={<ProjectTeamView />} index />

                    <Route element={<ProfileLayout />}>
                        <Route path="/profile" element={<ProfileView />} index />
                        <Route path="/profile/password" element={<ChangePasswordView />} index />
                    </Route>

                </Route>

                <Route element={<AuthLayout />}>
                    <Route path="/auth/login" element={<LoginView />} />
                    <Route path="/auth/register" element={<RegisterView />} />
                    <Route path="/auth/confirm-account" element={<ConfirmAccount />} />
                    <Route path="/auth/request-code" element={<RequestNewCodeView />} />
                    <Route path="/auth/forgot-password" element={<ForgotPassword />} />
                    <Route path="/auth/new-password" element={<NewPasswordView />} />
                </Route>
                <Route element={<AuthLayout />}>
                    <Route path="/404" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
