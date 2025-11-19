import type { ConfirmTokenType } from "@/types/index"
import NewPasswordForm from "../../auth/NewPasswordForm";
import NewPasswordToken from "../../auth/NewPasswordToken"
import { useState } from "react"

export default function NewPasswordView() {

  const [token, setToken] = useState<ConfirmTokenType['token']>('')
  const [isValidToken, setIsvalidToken] = useState(false)

  return (
    <>
      <h1 className="text-5xl font-black text-white">Restablecer contraseña</h1>
      <p className="text-2xl font-light text-white mt-5">
        Ingresa el codigo {''}
        <span className=" text-fuchsia-500 font-bold"> que recibiste al Email</span>
      </p>

      {!isValidToken ? <NewPasswordToken token={token} setToken={setToken} setIsvalidToken={setIsvalidToken} />
        :
        <NewPasswordForm token={token} />}
    </>
  )
}
