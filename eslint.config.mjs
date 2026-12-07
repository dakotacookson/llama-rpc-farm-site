// Report-only ESLint for the static marketing/docs site (browser scripts).
const browserGlobals = {
  window: "readonly", document: "readonly", navigator: "readonly",
  location: "readonly", localStorage: "readonly", sessionStorage: "readonly",
  fetch: "readonly", console: "readonly", setTimeout: "readonly",
  clearTimeout: "readonly", setInterval: "readonly", clearInterval: "readonly",
  URL: "readonly", URLSearchParams: "readonly", fetch: "readonly",
  requestAnimationFrame: "readonly", matchMedia: "readonly",
  getComputedStyle: "readonly", IntersectionObserver: "readonly",
  CustomEvent: "readonly", Event: "readonly", HTMLElement: "readonly",
  crypto: "readonly", atob: "readonly", btoa: "readonly",
};

export default [
  {
    files: ["**/*.js"],
    ignores: ["node_modules/**", "assets/vendor/**"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: browserGlobals,
    },
    rules: {
      "no-undef": "warn",
      "no-unused-vars": ["warn", { args: "none" }],
    },
  },
];
