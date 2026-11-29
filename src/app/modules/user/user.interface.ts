export enum IUserRole {
   ATTENDEE = 'ATTENDEE',
   ORGANIZER = 'ORGANIZER'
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