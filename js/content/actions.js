/* 手动行动：cost 消耗、effects 效果（同 Game.apply）、cooldown 冷却秒、logs 随机日志 */
Game.define('actions', [
  { id: 'light_fire', name: '点燃篝火', desc: '用枯枝点亮荒原上的第一簇微光。', cost: { wood: 5 }, requires: { has: { wood: 3 }, notFlags: ['fire_lit'] },
    effects: { bld: { campfire: 1 }, flags: ['fire_lit'], log: '火苗舔上枯枝，旷野里有了第一点暖意。' } },
  { id: 'gather_wood', name: '拾取枯木', desc: '在营地四周捡拾风化的胡杨枯枝。', cooldown: 2, effects: { res: { wood: [3, 6] } },
    logs: ['风把枯枝吹成了一堆。', '你在白灰里翻出几截发脆的木头。'] },
  { id: 'forage', name: '采集野果', desc: '在灰雪下搜寻耐寒的野果与块茎。', cooldown: 4, requires: { flags: ['fire_lit'] }, effects: { res: { food: [2, 5] } },
    logs: ['几颗耐寒的野果，挂着灰霜。', '雪下的块茎还没有烂透。'] },
  { id: 'scoop_ash', name: '收集白灰', desc: '用木铲收集表层纯净的白灰。', cooldown: 5, requires: { bld: { hut: 1 } }, effects: { res: { ash: [1, 3] } },
    logs: ['白灰在指缝间簌簌流下，像不会融化的雪。'] },
  { id: 'dig_stone', name: '敲取碎石', desc: '从冻土裸岩上敲下可用的石块。', cooldown: 4, requires: { bld: { hut: 1 } }, effects: { res: { stone: [2, 4] } },
    logs: ['铁钎磕在冻岩上，迸出几点火星。'] },
  { id: 'pick_herb', name: '采摘苦艾', desc: '在背风石缝间采摘耐寒草药与发光苔藓。', cooldown: 6, requires: { research: ['herbalism'] }, effects: { res: { herb: [1, 3] } },
    logs: ['苦艾叶片上凝着一层细微的银霜。', '你在石缝下采到了几株泛着微光的苔藓。'] },
  { id: 'sort_salvage', name: '拓录图样', desc: '在绘图桌前比对风化的碎石与旧木纹路，整理出一份可供推演的研究笔记。', cooldown: 12, cost: { wood: 3, stone: 3 },
    requires: { bld: { drafting_table: 1 } },
    effects: { res: { notes: 1 } }, logs: ['炭笔在木板上沙沙作响，你记下了一组关于风化纹路的观测笔记。'] },
]);
