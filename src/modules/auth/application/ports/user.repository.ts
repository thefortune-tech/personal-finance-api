export type CreateUserData ={
    name: string;
    email: string;
    passwordHash: string;
};

export type UserRecord= {
    id: string;
    name: string;
    email:string;
    passwordHash:string;
    createdAt: Date;
    updatedAt:Date;
};
export interface UserRepository{
    findByEmail(email:string): Promise<UserRecord| null>;
    create(data:CreateUserData): Promise<UserRecord>;
}