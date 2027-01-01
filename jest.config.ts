import type { Config } from "jest";

const config: Config = {
  clearMocks: true,
  // Test the code that npm publishes. Babel compiles lib differently from tsc.
  moduleNameMapper: { "^\\.\\./lib$": "<rootDir>/dist" },
  collectCoverage: true,
  coverageDirectory: "coverage",
};
export default config;
