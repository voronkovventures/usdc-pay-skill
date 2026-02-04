#!/usr/bin/env node
import { encodeURL } from "@solana/pay";
import { PublicKey, Keypair } from "@solana/web3.js";
import BigNumber from "bignumber.js";

// Env: SOLANA_PAY_RECIPIENT, SOLANA_PAY_USDC_MINT (default mainnet USDC)
const args = process.argv.slice(2);
const getArg = (k, d=null) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i+1] : d;
};

const recipient = process.env.SOLANA_PAY_RECIPIENT;
const usdcMint = process.env.SOLANA_PAY_USDC_MINT || "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const amountRaw = getArg("--amount", "10");
const label = process.env.SOLANA_PAY_LABEL || "USDC Pay Skill";
const message = process.env.SOLANA_PAY_MESSAGE || "Pay with USDC on Solana";

if (!recipient) {
  console.error("Missing SOLANA_PAY_RECIPIENT env var");
  process.exit(1);
}

const reference = new PublicKey(process.env.SOLANA_PAY_REFERENCE || Keypair.generate().publicKey);
const amount = new BigNumber(amountRaw);

const url = encodeURL({
  recipient: new PublicKey(recipient),
  amount,
  splToken: new PublicKey(usdcMint),
  reference,
  label,
  message,
});

console.log(url.toString());
console.log(`reference=${reference.toBase58()}`);
