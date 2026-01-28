export enum Role {
  ADMIN = "ADMIN",
  MANAGER = "MANAGER",
  USER = "USER",
}

export interface registerType {
  email: string;
  password: string;
  role: Role; 
}

export interface logintype {
  email: string;
  password: string;
}
