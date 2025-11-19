import { getTaskById } from "@/services/TaskService"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useLocation, useParams } from "react-router-dom"
import EditTaskModal from "./EditTaskModal"

export default function EditTaskData() {

    const location = useLocation()
    const params = useParams()
    const projectId = params.projectId!
    const queryParams = new URLSearchParams(location.search)
    const taskId = queryParams.get('editTask')!

    const { data, isError } = useQuery({
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({ projectId, taskId }),
        enabled: !!taskId // convierte el valor a boolean por medio de !! asi si viene es true sino es false
    })

    if(isError) return <Navigate to={'/404'}/>

    if (data) return <EditTaskModal data={data} taskId={taskId}/>
}
