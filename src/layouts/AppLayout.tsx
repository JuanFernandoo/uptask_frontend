import { Link, Navigate, Outlet } from "react-router-dom";
import Logo from "@/components/Logo";
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import NavMenu from "@/components/NavMenu";
import { useAuth } from "../hooks/useAuth";

export default function AppLayout() {

    const { data, isError, isLoading } = useAuth()

    if (isLoading) return 'Cargando...'
    if (isError) {
        return <Navigate to='/auth/login' />
    }

    if (data) return (
        <div className="min-h-screen flex flex-col bg-gray-100">
            <header className="bg-gray-800 py-4 shadow-md">
                <div className="flex items-center justify-between px-6 lg:px-20">
                    <div className="flex items-center w-64">
                        <Link to={'/'}>
                            <Logo />
                        </Link>
                    </div>
                    <NavMenu
                        name={data.name}
                    />
                </div>
            </header>

            <main className="flex-1 px-6 lg:px-24 py-10">
                <Outlet />
            </main>

            <footer className="p-5 border-t text-center text-sm text-gray-600 bg-white">
                <p>
                    Todos los derechos reservados {new Date().getFullYear()}
                </p>
            </footer>

            <ToastContainer
                pauseOnHover={false}
                pauseOnFocusLoss={false}
            />
        </div>
    );
}
