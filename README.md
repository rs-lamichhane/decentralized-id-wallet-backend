# Decentralized Identity (DID) Wallet Backend

A mock backend service demonstrating the issuance of W3C-compliant Verifiable Credentials (VCs) and Decentralized Identifiers (DIDs). 

## Project Context
This repository highlights my research and implementation skills within the SSI (Self-Sovereign Identity) ecosystem. It aligns closely with the core tenets of the **Blockpass Identity Lab**, proving technical readiness to work with decentralized cryptographic primitives.

## Features
* **DID Generation:** Mocks the generation of `did:web` identifiers using `Ed25519` keypairs.
* **Verifiable Credentials:** Issues standard W3C Verifiable Credentials complete with embedded cryptographic proofs (`Ed25519Signature2018`).
* **Zero-Trust Focus:** Demonstrates how institutions can issue assertions without maintaining centralized honeypots of user data.

## Usage
```bash
# Requires Node.js and TypeScript
npx ts-node src/did-issuer.ts
```
