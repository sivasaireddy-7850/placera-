import { APTITUDE_DEEP_PART1, type DeepAptitudeGuide } from "./seed-aptitude-deep-part1";
import { APTITUDE_DEEP_PART2 } from "./seed-aptitude-deep-part2";

export const APTITUDE_DEEP_GUIDES: Record<string, DeepAptitudeGuide> = {
  ...APTITUDE_DEEP_PART1,
  ...APTITUDE_DEEP_PART2,
};
