/** `POST …/Bingo/DJRequest/Insert_DJRequest` request body. */
export interface InsertDjRequest {
  DJ_ID: number;
  Song_ID: number;
  Song_Title: string;
  Song_Artist: string;
  Event_Code: string;
  Tip_Amount: number;
  Tip_Code: string;
  FromName: string;
  FromEmail: string;
  Comment: string | null;
  RequestDateTime: string;
}

/** `POST …/Bingo/DJRequest/Insert_DJRequest` response body. */
export interface InsertDjRequestResult {
  NewReq_ID: number | null;
  Message: string;
}

export type TipPaymentCode = 'VNM' | 'ZLL';

/** Row from `GET …/Get_DJRequest?djId={id}` → `Requests[]`. */
export interface DjRequestRecord {
  Req_ID: number;
  DJ_ID: number;
  Song_ID: number;
  Song_Title: string;
  Song_Artist: string;
  Event_Code: string;
  Event_Type: string;
  Event_Date: string | null;
  Tip_Amount: number;
  Tip_Code: string;
  Tip_Type: string;
  Bank_Type: string;
  FromName: string;
  FromEmail: string;
  Comment: string | null;
  DateTime: string;
}

/** `GET …/Get_DJRequest?djId={id}` response body. */
export interface GetDjRequestResult {
  Requests: DjRequestRecord[];
}
