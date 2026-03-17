import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.eqcoremobile",
  appName: "eqcore mobile",
  webDir: "public",
  server: {
    androidScheme: "http",
    url: "http://10.112.112.5:3000",
    cleartext: true,
  },
};

export default config;
