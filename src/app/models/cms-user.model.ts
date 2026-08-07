/** User record from `GET …/CMSDemo/User/Get_Users`. */
export interface CmsUser {
  UserId: number;
  UserName: string;
  Email: string;
  DisplayName: string;
  FirstName: string;
  LastName: string;
  UserAlias: string;
  City: string | null;
  State: string | null;
  Zip: string | null;
  PhoneNum: string | null;
  UserType: string;
  IsActive: boolean;
  LastLoginAt: string | null;
}

export interface GetUsersResult {
  Users: CmsUser[];
}
