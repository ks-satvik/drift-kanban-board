export type Label = { id: string; name: string; color: string }
export type Member = { id: string; name: string; initials: string; color: string; online: boolean }
export type Task = { id: string; title: string; description: string; labelIds: string[]; assigneeIds: string[]; due: string; comments: number; attachments: number; cover?: string; priority?: 'low' | 'medium' | 'high' }
export type Column = { id: string; title: string; tint: string; tasks: Task[] }
export type Board = { id: string; title: string; subtitle: string; columns: Column[] }
export type User = { name: string; email: string; initials: string }

