// types.ts
export interface ValidateAccountRequest {
  accountNumber: string;
  bankCode: string;
}

export interface ValidateAccountResponse {
  accountName: string;
}

export interface TransferRequest {
  recipientAccount: string;
  bankCode: string;
  amount: number;
  narration?: string;
}

export interface TransferResponse {
  status: string;
  reference: string;
}
