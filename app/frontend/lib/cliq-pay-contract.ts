/**
 * CliqPay Smart Contract SDK
 * 
 * TypeScript SDK for interacting with the CliqPay Move smart contract on Movement.
 * Provides transaction builders for all contract functions.
 */

import { 
  AccountAddress, 
  generateSigningMessageForTransaction,
  AccountAuthenticatorEd25519,
  Ed25519PublicKey,
  Ed25519Signature,
  SimpleTransaction,
  InputEntryFunctionData,
} from '@aptos-labs/ts-sdk';
import { movementClient, CLIQ_PAY_MODULE } from './movement-client';

// Re-export types
export type { SimpleTransaction };

/**
 * Build a create_group transaction payload
 */
export function buildCreateGroupPayload(
  name: string,
  description: string,
  creatorNickname: string,
  seed: Uint8Array
): InputEntryFunctionData {
  return {
    function: `${CLIQ_PAY_MODULE}::cliq_pay::create_group` as `${string}::${string}::${string}`,
    functionArguments: [name, description, creatorNickname, Array.from(seed)],
  };
}

/**
 * Build a create_group transaction (Self-Custodial)
 */
export async function buildCreateGroupTransaction(
  sender: string,
  name: string,
  description: string,
  creatorNickname: string,
  seed: Uint8Array
): Promise<SimpleTransaction> {
  return movementClient.transaction.build.simple({
    sender: AccountAddress.from(sender),
    data: buildCreateGroupPayload(name, description, creatorNickname, seed),
  });
}

/**
 * Build an add_member transaction payload
 */
export function buildAddMemberPayload(
  groupAddress: string,
  memberAddress: string,
  nickname: string
): InputEntryFunctionData {
  return {
    function: `${CLIQ_PAY_MODULE}::cliq_pay::add_member` as `${string}::${string}::${string}`,
    functionArguments: [groupAddress, memberAddress, nickname],
  };
}

/**
 * Build an add_member transaction (Self-Custodial)
 */
export async function buildAddMemberTransaction(
  sender: string,
  groupAddress: string,
  memberAddress: string,
  nickname: string
): Promise<SimpleTransaction> {
  return movementClient.transaction.build.simple({
    sender: AccountAddress.from(sender),
    data: buildAddMemberPayload(groupAddress, memberAddress, nickname),
  });
}

/**
 * Build an add_expense transaction payload
 */
export function buildAddExpensePayload(
  groupAddress: string,
  description: string,
  amount: number,
  participants: string[],
  receiptHash: Uint8Array = new Uint8Array()
): InputEntryFunctionData {
  return {
    function: `${CLIQ_PAY_MODULE}::cliq_pay::add_expense` as `${string}::${string}::${string}`,
    functionArguments: [
      groupAddress, 
      description, 
      amount, 
      participants, 
      Array.from(receiptHash)
    ],
  };
}

/**
 * Build an add_expense transaction (Self-Custodial)
 */
export async function buildAddExpenseTransaction(
  sender: string,
  groupAddress: string,
  description: string,
  amount: number,
  participants: string[],
  receiptHash: Uint8Array = new Uint8Array()
): Promise<SimpleTransaction> {
  return movementClient.transaction.build.simple({
    sender: AccountAddress.from(sender),
    data: buildAddExpensePayload(groupAddress, description, amount, participants, receiptHash),
  });
}

/**
 * Build a settle_debt transaction payload
 */
export function buildSettleDebtPayload(
  groupAddress: string,
  creditor: string,
  amount: number
): InputEntryFunctionData {
  return {
    function: `${CLIQ_PAY_MODULE}::cliq_pay::settle_debt` as `${string}::${string}::${string}`,
    functionArguments: [groupAddress, creditor, amount],
  };
}

/**
 * Build a settle_debt transaction (Self-Custodial)
 */
export async function buildSettleDebtTransaction(
  sender: string,
  groupAddress: string,
  creditor: string,
  amount: number
): Promise<SimpleTransaction> {
  return movementClient.transaction.build.simple({
    sender: AccountAddress.from(sender),
    data: buildSettleDebtPayload(groupAddress, creditor, amount),
  });
}

/**
 * View functions - read data from the contract
 */

/**
 * Get group name
 */
export async function getGroupName(groupAddress: string): Promise<string> {
  const result = await movementClient.view({
    payload: {
      function: `${CLIQ_PAY_MODULE}::cliq_pay::get_group_name` as `${string}::${string}::${string}`,
      functionArguments: [groupAddress],
    },
  });
  return result[0] as string;
}

/**
 * Get member balance (total_owed, total_owing)
 */
export async function getMemberBalance(
  groupAddress: string, 
  memberAddress: string
): Promise<{ totalOwed: number; totalOwing: number }> {
  const result = await movementClient.view({
    payload: {
      function: `${CLIQ_PAY_MODULE}::cliq_pay::get_member_balance` as `${string}::${string}::${string}`,
      functionArguments: [groupAddress, memberAddress],
    },
  });
  return {
    totalOwed: Number(result[0]),
    totalOwing: Number(result[1]),
  };
}

/**
 * Transaction Submission Utilities
 */

/**
 * Create an authenticator from a signature
 */
export function createAuthenticator(
  publicKey: string,
  signature: string
): AccountAuthenticatorEd25519 {
  return new AccountAuthenticatorEd25519(
    new Ed25519PublicKey(publicKey),
    new Ed25519Signature(signature.startsWith('0x') ? signature.slice(2) : signature)
  );
}

/**
 * Submit a signed transaction (Self-Custodial)
 */
export async function submitTransaction(
  transaction: SimpleTransaction,
  authenticator: AccountAuthenticatorEd25519
) {
  const pending = await movementClient.transaction.submit.simple({
    transaction,
    senderAuthenticator: authenticator,
  });

  const executed = await movementClient.waitForTransaction({
    transactionHash: pending.hash,
  });

  return executed;
}

/**
 * Submit a transaction via Backend (Custodial)
 * 
 * @param payload - The transaction payload (function and arguments)
 * @param accessToken - Privy Access Token
 */
export async function submitCustodialTransaction(
  payload: InputEntryFunctionData,
  accessToken: string
) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  
  const response = await fetch(`${API_URL}/transactions/execute`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      payload: payload
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to submit custodial transaction');
  }

  return response.json();
}

/**
 * Generate signing message for a transaction
 */
export function getSigningMessage(transaction: SimpleTransaction): Uint8Array {
  return generateSigningMessageForTransaction(transaction);
}
