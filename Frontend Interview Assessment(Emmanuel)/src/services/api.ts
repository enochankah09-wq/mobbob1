import type {
  ValidateAccountRequest,
  TransferRequest,
  TransferResponse,
  ValidateAccountResponse,
} from "../type";

export const validateAccount = async (
  data: ValidateAccountRequest
): Promise<ValidateAccountResponse> => {
  await new Promise((res) => setTimeout(res, 800));

  if (data.accountNumber === "0241234567") {
    return { accountName: "KWAME ASANTE" };
  }

  throw new Error("Invalid account");
};

export const transferMoney = async (
  data: TransferRequest
): Promise<TransferResponse> => {
  await new Promise((res) => setTimeout(res, 1000));

  return {
    status: "success",
    reference: "TXN" + Math.floor(Math.random() * 100000),
  };
};
