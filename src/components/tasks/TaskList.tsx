import type { ProjectType, TaskProjectType, TaskStatusType } from "@/types/index"
import TasckCard from "./TasckCard"
import { statusTtranslation } from "@/locales/es"
import DropTask from "./DropTask"
import { DndContext, type DragEndEvent } from "@dnd-kit/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { putTaskStatus } from "@/services/TaskService"
import { toast } from "react-toastify"
import { useParams } from "react-router-dom"

type TaskListProps = {
    task: TaskProjectType[]
    canEdit: boolean
}

type GroupTaskType = {
    [key: string]: TaskProjectType[]
}

const initialStatusGroups: GroupTaskType = {
    pending: [],
    onHold: [],
    inProgress: [],
    underReview: [],
    completed: [],
}

const statusStyle: { [key: string]: string } = {
    pending: 'border-t-slate-500',
    onHold: 'border-t-red-500',
    inProgress: 'border-t-blue-500',
    underReview: 'border-t-amber-500',
    completed: 'border-t-emerald-500'
}

export default function TaskList({ task, canEdit }: TaskListProps) {

    const params = useParams()
    const projectId = params.projectId!
    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: putTaskStatus,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            queryClient.invalidateQueries({ queryKey: ['project', projectId] })
        }
    })

    const groupedTasks = task.reduce((acc, task) => { //El reduce es para ir agregando a donde pertenece
        let currentGroup = acc[task.taskStatus] ? [...acc[task.taskStatus]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.taskStatus]: currentGroup };
    }, initialStatusGroups);

    const handleDragEnd = (e: DragEndEvent) => {
        const { over, active } = e
        if (over && over.id) {
            const taskId = active.id.toString()
            const taskStatus = over.id as TaskStatusType
            mutate({ projectId, taskId, taskStatus })

            queryClient.setQueryData(['project', projectId], (prevData: ProjectType) => {
                const updatedTasks = prevData.tasks.map((task) => {
                    if (task._id === taskId) {
                        return {
                            ...task,
                            taskStatus
                        }
                    }
                    return task
                })
                return {
                    ...prevData,
                    tasks: updatedTasks
                }
            })
        }
    }

    return (
        <>
            <h2 className="text-5xl font-black my-10">Tareas</h2>

            <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
                <DndContext onDragEnd={handleDragEnd}>
                    {Object.entries(groupedTasks).map(([status, tasks]) => (
                        <div key={status} className='min-w-[300px] 2xl:min-w-0 2xl:w-1/5'>
                            <h3 className={`capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 ${statusStyle[status]}`}>
                                {statusTtranslation[status]}
                            </h3>
                            <DropTask status={status} />
                            <ul className='mt-5 space-y-5'>
                                {tasks.length === 0 ? (
                                    <li className="text-gray-500 text-center pt-3">No Hay tareas</li>
                                ) : (
                                    tasks.map(task => <TasckCard key={task._id} task={task}
                                        canEdit={canEdit}
                                    />)
                                )}
                            </ul>
                        </div>
                    ))}
                </DndContext>
            </div>
        </>
    )
}
