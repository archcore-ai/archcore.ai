/* Content registry for /how-to-use.
 *
 * The page was a five-branch wizard with a per-step Plugin / CLI toggle, then
 * a catalog of six jobs. It is now one init → plan → as you go → review cycle:
 * see .archcore/landing/how-to-use-cases.adr.md.
 */
export { CYCLE_STAGES, INIT_COMMAND } from "./cycle";
export type { CycleStage } from "./types";
