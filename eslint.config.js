// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  ...expoConfig, // Pastikan ada spread operator (...) di sini
  {
    rules: {
      "no-unused-vars": "off", // Mematikan peringatan variabel tidak terpakai
      "@typescript-eslint/no-unused-vars": "off", // Jika kamu pakai TypeScript
    },
  },
  {
    ignores: ['dist/*'],
  },
]);