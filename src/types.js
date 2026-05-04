/**
 * @typedef {Object} FlagDefinition
 * @property {boolean} [default]
 * @property {number|Object} [rollout]
 * @property {boolean} [unused]
 * @property {string} [lastModified]
 */

/**
 * @typedef {Object.<string, FlagDefinition>} EnvironmentFlags
 */

/**
 * @typedef {Object} DriftReport
 * @property {string[]} envNames
 * @property {Array<{flag: string, presentIn: string[], absentFrom: string[]}>} missing
 * @property {Array<{flag: string, values: Array<{env: string, value: FlagDefinition}>}>} valueDrift
 */

export {};
