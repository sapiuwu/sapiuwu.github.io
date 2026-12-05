/**
 * Download URL for the Windows installer.
 * Currently hosted on MEGA; keep in one place so it can be swapped
 * for a signed release URL later.
 */
export const DOWNLOAD_URL =
  "https://mega.nz/file/hQhlnaAb#YMGN-gx8w8Ho7HJnmRwyRov__g77oG8BC6OK_o47h5I";

export const APP_VERSION = "1.0.0";

export const SITE = {
  name: "EOS Antivirus",
  shortName: "EOS",
  url: "https://eosantivirus.id",
  email: "halo@eosantivirus.id",
  tagline: {
    id: "Antivirus lokal untuk bisnis kecil Indonesia — ringan, offline-first, patuh UU PDP.",
    en: "A local antivirus for small businesses in Indonesia — lightweight, offline-first, PDP-law compliant.",
  },
} as const;
