// 合併各回劇本。同名場景會互相覆蓋，所以 tools/test.mjs 會檢查 id 不重複、章節引用的場景都存在。
import { STORY as STORY1 } from './story.js';
import { STORY2 } from './story2.js';
export const STORY_PARTS = [STORY1, STORY2];
export const STORY = Object.assign({}, ...STORY_PARTS);
