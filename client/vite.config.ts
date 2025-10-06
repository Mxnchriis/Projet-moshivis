import type { ProxyOptions, UserConfig } from "vite";
import { defineConfig, loadEnv } from "vite";
import topLevelAwait from "vite-plugin-top-level-await";

export default defineConfig(({ mode }: { mode: string }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const proxyConf: Record<string, string | ProxyOptions> = env.VITE_QUEUE_API_URL
    ? {
        "/api": {
          target: env.VITE_QUEUE_API_URL,
          changeOrigin: true,
        },
      }
    : {};

  const config: UserConfig = {
    server: {
      host: "0.0.0.0",
      port: 5173,
      // https: false  <-- on supprime cette ligne, HTTP est le comportement par défaut
      proxy: proxyConf,
    },
    plugins: [
      topLevelAwait({
        promiseExportName: "__tla",
        promiseImportName: (i) => `__tla_${i}`,
      }),
    ],
  };

  return config;
});
