import { LESSON_01 } from "./lesson01";
import { LESSON_02 } from "./lesson02";
import { LESSON_03 } from "./lesson03";
import { LESSON_04 } from "./lesson04";
import { LESSON_05 } from "./lesson05";
import { LESSON_06 } from "./lesson06";
import { LESSON_07 } from "./lesson07";
import { LESSON_08 } from "./lesson08";
import { LESSON_09 } from "./lesson09";
import { LESSON_10 } from "./lesson10";
import { LESSON_11 } from "./lesson11";
import { LESSON_12 } from "./lesson12";
import { LESSON_13 } from "./lesson13";
import { LESSON_14 } from "./lesson14";
import { LESSON_15 } from "./lesson15";
import { LESSON_16 } from "./lesson16";
import { annotateLessonsWithNewFlags, type LessonContent } from "./types";

export const LESSONS: LessonContent[] = annotateLessonsWithNewFlags([LESSON_01, LESSON_02, LESSON_03, LESSON_04, LESSON_05, LESSON_06, LESSON_07, LESSON_08, LESSON_09, LESSON_10, LESSON_11, LESSON_12, LESSON_13, LESSON_14, LESSON_15, LESSON_16]);

export * from "./types";
