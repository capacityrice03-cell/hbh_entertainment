import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // 素材/ 是本機工作區（已 gitignore），裡面有截圖用的瀏覽器暫存檔和一次性腳本，不屬於網站程式
    "素材/**",
  ]),
]);

export default eslintConfig;
