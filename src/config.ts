export type StellarNetwork = "testnet" | "mainnet";

export interface UmbraConfig {
  /** Target Stellar network for SDK calls. */
  stellarNetwork: StellarNetwork;
  /** Soroban RPC endpoint used for contract simulation and submission. */
  sorobanRpcUrl: string;
  /** Optional deployed verifier contract ID. */
  verifierContractId?: string;
  /** Optional Stellar secret key for local scripts and examples. */
  stellarSecretKey?: string;
  /** Enables verbose SDK logging when true. */
  debug: boolean;
}

type UmbraEnv = Partial<
  Record<
    | "STELLAR_NETWORK"
    | "SOROBAN_RPC_URL"
    | "UMBRA_VERIFIER_CONTRACT_ID"
    | "STELLAR_SECRET_KEY"
    | "UMBRA_DEBUG",
    string
  >
>;

export const DEFAULT_UMBRA_CONFIG: UmbraConfig = {
  stellarNetwork: "testnet",
  sorobanRpcUrl: "https://soroban-testnet.stellar.org",
  debug: false,
};

function readOptional(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed || undefined;
}

function readStellarNetwork(value: string | undefined): StellarNetwork {
  const network = readOptional(value) ?? DEFAULT_UMBRA_CONFIG.stellarNetwork;
  if (network === "testnet" || network === "mainnet") return network;
  throw new Error('STELLAR_NETWORK must be "testnet" or "mainnet"');
}

function readBoolean(value: string | undefined): boolean {
  const normalized = readOptional(value)?.toLowerCase();
  return (
    normalized === "1" ||
    normalized === "true" ||
    normalized === "yes" ||
    normalized === "on"
  );
}

function readProcessEnv(): UmbraEnv {
  const globalProcess = (globalThis as { process?: { env?: UmbraEnv } })
    .process;
  return globalProcess?.env ?? {};
}

export function readUmbraConfig(env: UmbraEnv = readProcessEnv()): UmbraConfig {
  return {
    stellarNetwork: readStellarNetwork(env.STELLAR_NETWORK),
    sorobanRpcUrl:
      readOptional(env.SOROBAN_RPC_URL) ?? DEFAULT_UMBRA_CONFIG.sorobanRpcUrl,
    verifierContractId: readOptional(env.UMBRA_VERIFIER_CONTRACT_ID),
    stellarSecretKey: readOptional(env.STELLAR_SECRET_KEY),
    debug: readBoolean(env.UMBRA_DEBUG),
  };
}

export const umbraConfig = readUmbraConfig();
