export interface TaskInfo {
    id: string;
    taskId: string;
    title: string;
    description?: string;
    status?: number;
    userId?: string;
    groupId?: string;
    sprintId?: string;
    //creationDate: Date;
}
