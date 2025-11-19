import { Fragment } from "react";
import { Popover, Transition } from "@headlessui/react";
import { Bars3Icon } from "@heroicons/react/20/solid";
import { Link } from "react-router-dom";
import type { UserType } from "../types";
import { useQueryClient } from "@tanstack/react-query";

type NavMenuProps = {
    name: UserType['name']
}

export default function NavMenu({ name }: NavMenuProps) {
    const queryClient = useQueryClient()
    const logout = () => {
        localStorage.removeItem('AUTH_TOKEN')
        queryClient.invalidateQueries({ queryKey: ['user'] })
    }
    return (
        <Popover className="relative">
            <Popover.Button
                className="inline-flex items-center justify-center rounded-md bg-purple-500 p-2 text-white hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
                aria-label="Abrir menú de navegación"
            >
                <Bars3Icon className="w-6 h-6" />
            </Popover.Button>
            <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
            >
                <Popover.Panel className="absolute right-0 z-10 mt-3 w-56 origin-top-right rounded-xl bg-white shadow-lg ring-1 ring-gray-900/10 focus:outline-none">
                    <div className="p-4 text-sm font-medium text-gray-900">
                        <p className="text-center mb-2 text-gray-700">Hola: {name}</p>
                        <Link
                            to="/profile"
                            className="block p-2 rounded-md hover:bg-purple-50 hover:text-purple-900"
                        >
                            Mi Perfil
                        </Link>
                        <Link
                            to="/"
                            className="block p-2 rounded-md hover:bg-purple-50 hover:text-purple-900"
                        >
                            Mis Proyectos
                        </Link>
                        <button
                            type="button"
                            onClick={logout}
                            className="block w-full text-left p-2 rounded-md hover:bg-purple-50 hover:text-purple-900"
                        >
                            Cerrar Sesión
                        </button>
                    </div>
                </Popover.Panel>
            </Transition>
        </Popover>
    );
}
