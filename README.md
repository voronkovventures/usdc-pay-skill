# USDC Pay Skill (Solana Pay)

Small CLI/skill to generate **Solana Pay** payment links for **USDC**. Built for the USDC Hackathon (Skill track).

## What it does
- Generates a Solana Pay URL with recipient + USDC mint + amount
- Returns a `reference` for tracking
- Works with any wallet that supports Solana Pay

## Quick start

```bash
npm install
export SOLANA_PAY_RECIPIENT=YOUR_SOLANA_ADDRESS
export SOLANA_PAY_USDC_MINT=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
node src/index.js --amount 10
```

Output:
```
solana:... (payment link)
reference=...
```

## Env vars
- `SOLANA_PAY_RECIPIENT` (required)
- `SOLANA_PAY_USDC_MINT` (optional, default mainnet USDC)
- `SOLANA_PAY_LABEL` (optional)
- `SOLANA_PAY_MESSAGE` (optional)
- `SOLANA_PAY_REFERENCE` (optional)

## Notes
- USDC mint default is mainnet.
- Use the `reference` to verify payment on-chain if needed.

## Next steps
- Add API endpoint wrapper
- Add transaction verification
- Add webhook callbacks
