export interface IUser {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  hashed_password: string;
  createdAt: Date;
  updatedAt: Date;
}
