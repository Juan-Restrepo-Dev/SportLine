export interface Client {
  id: string;
  document: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | undefined;
  createdAt: Date;
  updatedAt: Date;
}

