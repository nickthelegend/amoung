import { http, createConfig } from "wagmi";
import { defineChain } from "viem";
import { injected } from "wagmi/connectors";

// Define opBNB Testnet
export const opBNBTestnet = defineChain({
  id: 5611,
  name: "opBNB Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "tBNB",
    symbol: "tBNB",
  },
  rpcUrls: {
    default: {
      http: ["https://opbnb-testnet-rpc.bnbchain.org"],
    },
  },
  blockExplorers: {
    default: { name: "opBNBScan", url: "https://testnet.opbnbscan.com" },
  },
});

// Local development chain
export const localhost = defineChain({
  id: 31337,
  name: "Localhost",
  nativeCurrency: {
    decimals: 18,
    name: "ETH",
    symbol: "ETH",
  },
  rpcUrls: {
    default: {
      http: ["http://localhost:8545"],
    },
  },
});

export const config = createConfig({
  chains: [opBNBTestnet, localhost],
  connectors: [
    injected({
      target() {
        if (typeof window === "undefined") return undefined;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const w = window as any;
        if (w.okxwallet) {
          return {
            id: "okxWallet",
            name: "OKX Wallet",
            provider: w.okxwallet as never,
          };
        }
        if (w.ethereum) {
          return {
            id: "injected",
            name: "Injected",
            provider: w.ethereum as never,
          };
        }
        return undefined;
      },
    }),
  ],
  transports: {
    [opBNBTestnet.id]: http(),
    [localhost.id]: http(),
  },
});

// Contract addresses - update after deployment
export const CONTRACT_ADDRESSES = {
  factory: process.env.NEXT_PUBLIC_FACTORY_ADDRESS as `0x${string}` || "0x0000000000000000000000000000000000000000",
};
