// 合併各回劇本。同名場景會互相覆蓋，所以 tools/test.mjs 會檢查 id 不重複、章節引用的場景都存在。
import { STORY as STORY1 } from './story.js';
import { STORY2 } from './story2.js';
import { STORY3 } from './story3.js';
import { STORY4 } from './story4.js';
import { STORY5 } from './story5.js';
import { STORY6 } from './story6.js';
import { STORY7 } from './story7.js';
import { STORY8 } from './story8.js';
import { STORY9 } from './story9.js';
import { STORY10 } from './story10.js';
export const STORY_PARTS = [STORY1, STORY2, STORY3, STORY4, STORY5, STORY6, STORY7, STORY8, STORY9, STORY10];
export const STORY = Object.assign({}, ...STORY_PARTS);
