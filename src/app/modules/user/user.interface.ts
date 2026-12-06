export enum IUserRole {
   attendee = 'attendee',
   organizer = 'organizer'
}

export interface IUser  {
    id : string,
    name:string,
    email:string,
    password:string,
    role:IUserRole,
    created_at?:Date,
    update_at?:Date
}