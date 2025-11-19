import EditProjectForm from "@/components/EditProjectForm"
import { getProjectsById } from "@/services/ProjectService"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useParams } from "react-router-dom"

export default function EditProjectView() {
    const params = useParams()
    const projectId = params.projectId!

    const { data, isLoading, isError } = useQuery({
        queryKey: ['editProject', projectId],
        queryFn: () => getProjectsById(projectId),
        retry: 1
    })

    if (isLoading) return 'cCargando...'
    if (isError) return <Navigate to='/404' />
    if (data) return <EditProjectForm data={data} projectId= {projectId} />
}
