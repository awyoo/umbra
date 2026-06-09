# Known Limitations

Umbra is an early SDK for building zero-knowledge applications on Stellar Protocol 25. This page documents current constraints so integrators can decide whether the SDK is ready for their use case.

Severity levels:

- **Critical** - do not use for production financial value until this is resolved.
- **High** - acceptable only for prototypes, testnet flows, or carefully reviewed internal tools.
- **Medium** - important integration constraint, but not usually a blocker for experimentation.
- **Low** - documentation or compatibility caveat.

## Summary

| Limitation                         | Severity | Status                        | Roadmap                                                                                                                                                 |
| ---------------------------------- | -------: | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Requires Stellar Protocol 25+      |     High | Platform constraint           | [#44](https://github.com/umbraZK/umbra/issues/44), [#50](https://github.com/umbraZK/umbra/issues/50)                                                    |
| BN254 only; no BLS12-381 support   |   Medium | Not implemented               | [#52](https://github.com/umbraZK/umbra/issues/52), [#54](https://github.com/umbraZK/umbra/issues/54)                                                    |
| `0.1.0` pre-production API         |     High | Not production stable         | [#73](https://github.com/umbraZK/umbra/issues/73), [#76](https://github.com/umbraZK/umbra/issues/76)                                                    |
| Groth16 first; PLONK is planned    |   Medium | Partially implemented         | [#52](https://github.com/umbraZK/umbra/issues/52)                                                                                                       |
| Circom 2.x examples required today |   Medium | Current toolchain requirement | [#43](https://github.com/umbraZK/umbra/issues/43), [#45](https://github.com/umbraZK/umbra/issues/45)                                                    |
| Not audited                        | Critical | Open security work            | [#85](https://github.com/umbraZK/umbra/issues/85), [#86](https://github.com/umbraZK/umbra/issues/86), [#90](https://github.com/umbraZK/umbra/issues/90) |
| No mobile or React Native support  |   Medium | Not implemented               | [#60](https://github.com/umbraZK/umbra/issues/60), [#98](https://github.com/umbraZK/umbra/issues/98)                                                    |

## Stellar Protocol 25+ Required

**Severity:** High
**Status:** Platform constraint, not an Umbra bug

Umbra wraps Stellar's Protocol 25 zero-knowledge primitives, including BN254 operations and Poseidon hashing. Networks that do not expose those host functions cannot run Umbra verification flows.

Mainnet and supported testnet environments must therefore be on Protocol 25 or later. Integrators targeting older private networks or custom Soroban environments should upgrade the network before adopting Umbra.

Roadmap links:

- [#44 - Document Stellar Protocol 25 BN254 and Poseidon precompile specifications](https://github.com/umbraZK/umbra/issues/44)
- [#50 - Add Stellar testnet developer setup guide](https://github.com/umbraZK/umbra/issues/50)

## BN254 Only

**Severity:** Medium
**Status:** Not implemented

The current SDK targets BN254 because that is the curve family exposed by Stellar Protocol 25 and used by common Groth16/PLONK circuits. Umbra does not currently expose BLS12-381 helpers, BLS signatures, or pairing operations outside the BN254 path.

Use Umbra when your circuit and verifier are BN254-compatible. Treat BLS12-381 support as out of scope for the current release until the proof-system roadmap explicitly adds it.

Roadmap links:

- [#52 - Write ZK proof system comparison guide](https://github.com/umbraZK/umbra/issues/52)
- [#54 - Add SDK comparison document vs snarkjs, bellman, and gnark](https://github.com/umbraZK/umbra/issues/54)

## Pre-Production `0.1.0`

**Severity:** High
**Status:** Not production stable

The package is currently version `0.1.0`. APIs, file layout, error shapes, package exports, and example conventions can change before a stable `1.0` release.

Pin exact versions in prototypes, review changelogs before upgrading, and do not assume semver-level compatibility guarantees until the release process is formalized.

Roadmap links:

- [#72 - Add CHANGELOG.md following Keep a Changelog format](https://github.com/umbraZK/umbra/issues/72)
- [#73 - Set up semantic-release for automated versioning and npm publishing](https://github.com/umbraZK/umbra/issues/73)
- [#76 - Add automated npm publish workflow on version tag](https://github.com/umbraZK/umbra/issues/76)

## Groth16 First, PLONK Planned

**Severity:** Medium
**Status:** Partially implemented

Umbra is designed around common ZK proof-system workflows, but the current public examples and verifier assumptions are Groth16-first. PLONK remains a roadmap item, and STARK-style workflows are not in scope for this SDK version.

If your application requires PLONK, treat the current SDK as experimental until the proof-system guide and verifier examples document the exact support level.

Roadmap link:

- [#52 - Write ZK proof system comparison guide](https://github.com/umbraZK/umbra/issues/52)

## Circom 2.x Toolchain

**Severity:** Medium
**Status:** Current toolchain requirement

The current proof-generation flow assumes Circom 2.x style artifacts such as WASM and proving-key files. Existing Circom circuits should remain portable, but other DSLs may need adapters, verifier export steps, or custom build scripts.

This is not an intentional long-term lock-in. It is the first supported path while the SDK documents circuit-authoring and migration flows.

Roadmap links:

- [#43 - Write circuit writing guide for creating Umbra-compatible ZK circuits](https://github.com/umbraZK/umbra/issues/43)
- [#45 - Write migration guide for developers coming from snarkjs/circom or Ethereum](https://github.com/umbraZK/umbra/issues/45)

## Not Audited

**Severity:** Critical
**Status:** Open security work

Umbra has not completed an independent security audit. Do not use it for mainnet financial applications, custody flows, production privacy guarantees, or irreversible user funds without a separate security review.

At minimum, production users should wait for the disclosure process, threat model, cryptographic parameter review, and supply-chain controls to mature.

Roadmap links:

- [#85 - Create SECURITY.md with vulnerability disclosure policy](https://github.com/umbraZK/umbra/issues/85)
- [#86 - Audit cryptographic parameter handling for side-channel risks](https://github.com/umbraZK/umbra/issues/86)
- [#88 - Add supply chain security measures](https://github.com/umbraZK/umbra/issues/88)
- [#90 - Create threat model document for SDK users and contributors](https://github.com/umbraZK/umbra/issues/90)

## No Mobile Or React Native Support Yet

**Severity:** Medium
**Status:** Not implemented

The current SDK targets Node.js and browser-like TypeScript environments. Mobile bundlers and React Native runtimes may need extra work for BigInt support, binary file access, WebAssembly loading, worker isolation, and cryptographic dependency bundling.

Browser examples and Web Worker support are the closest planned stepping stones, but they should not be treated as mobile support.

Roadmap links:

- [#60 - Create browser-compatible example using ES modules](https://github.com/umbraZK/umbra/issues/60)
- [#95 - Add lazy loading for heavy cryptographic dependencies](https://github.com/umbraZK/umbra/issues/95)
- [#98 - Add Web Worker support for non-blocking proof generation in browsers](https://github.com/umbraZK/umbra/issues/98)

## What Is Out Of Scope For `0.1.x`

- Guaranteeing production financial safety without an audit.
- Supporting non-Stellar chains directly.
- Supporting curves that Stellar Protocol 25 does not expose.
- Providing a full mobile SDK.
- Hiding all account history from public explorers. Umbra can help build privacy-preserving workflows, but public chains remain transparent at the account and transaction layer.

## Upgrade Guidance

Use Umbra today for testnet development, prototypes, examples, and internal research. Before using it in production, wait for the security roadmap to mature, pin a reviewed version, and run application-specific audits for your circuits, verifier contracts, and wallet/signing flows.
