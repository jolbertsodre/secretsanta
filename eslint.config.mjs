import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import stylistic from "@stylistic/eslint-plugin";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),

  {
    plugins: {
      "@stylistic": stylistic,
    },
  },
  {
    globals: {
      camelcase: [
        "warn",
        "always",
        { ignoreDestructuring: true, ignoreImports: true },
      ],
      eqeqeqeq: ["error", "always", "smart"],
      "no-var": "error",
      "@stylistic/semi": ["error", "always"],
      "@stylistic/quotes": [
        "error",
        "double",
        { avoidEscape: true, allowTemplateLiterals: "avoidEscape" },
      ],
      "@stylistic/indent": ["error", 2],
    },
  },
]);

export default eslintConfig;
