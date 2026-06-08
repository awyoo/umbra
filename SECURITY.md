# Security Policy

Umbra is a zero-knowledge privacy SDK for Stellar. Please report suspected
vulnerabilities privately so maintainers can protect users and coordinate fixes
before public disclosure.

## Supported Versions

Umbra is pre-1.0 software. Security fixes are provided for the latest published
release and the current `main` branch.

| Version | Supported |
|---------|-----------|
| Latest release | Yes |
| `main` branch | Yes |
| Older releases | No |

## In Scope

Security reports are welcome for:

- SDK cryptography helpers, including BN254, Poseidon, proof construction, and
  proof verification code.
- Soroban interaction helpers and verifier contract call construction.
- Example private-payment, proof-generation, and proof-verification flows when
  they show unsafe patterns that users may copy.
- TypeScript APIs that could cause incorrect proof inputs, malformed verifier
  calls, or unsafe network assumptions.

## Out of Scope

The following are outside this repository's security policy:

- Vulnerabilities in the Stellar network, Soroban host functions, RPC providers,
  or wallet providers themselves.
- Vulnerabilities in third-party proving systems, circuits, or verifier
  contracts not maintained in this repository.
- Social engineering, phishing, spam, or physical attacks.
- Denial-of-service testing against public infrastructure without prior written
  approval.
- Findings that require leaked secrets, compromised developer machines, or
  intentionally unsafe local configuration.

## Reporting a Vulnerability

Please report vulnerabilities through one of these private channels:

- Email: security@umbra.dev
- GitHub private vulnerability reporting from this repository's **Security** tab

Include as much detail as possible:

- Affected files, APIs, versions, or example flows.
- Reproduction steps or proof-of-concept code.
- Expected impact on privacy, proof verification, funds, or developer safety.
- Suggested fixes or mitigations, if known.

Do not include private keys, seed phrases, production secrets, or live user data
in a report.

## Response Timeline

Maintainers aim to:

- Acknowledge new reports within 48 hours.
- Provide a full initial response within 7 days.
- Share remediation status as fixes are developed and reviewed.
- Coordinate public disclosure after a fix is available, or within 90 days by
  default when a fix requires longer coordination.

If a vulnerability is actively exploited, maintainers may shorten the disclosure
timeline to protect users.

## Coordinated Disclosure

Please avoid public disclosure until maintainers have had a reasonable chance to
triage and patch the issue. When a fix is released, the advisory should include
the affected versions, severity, impact, mitigation steps, and reporter credit
when desired.

## Acknowledgment

Umbra does not currently operate a standing paid bug bounty program. High-quality
reports that improve user privacy or funds safety may be acknowledged in a
GitHub Security Advisory, release notes, or project documentation when the
reporter wants public credit.
