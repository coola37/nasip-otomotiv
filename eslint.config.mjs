import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Turkish prose legitimately contains ' and " inside JSX text
      // (e.g. "19:00'a", "Ruhsatta \"Şasi No\""). React escapes them at render.
      "react/no-unescaped-entities": "off",
      // react-hook-form's ref-based API is flagged by the React Compiler check;
      // this project does not adopt the compiler.
      "react-hooks/incompatible-library": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
