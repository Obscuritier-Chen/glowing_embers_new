/* 探索节点：ring 环带、travel 单程秒数、supply 每人携带口粮、searchCost 每人每次搜刮口粮、searchTime 搜刮耗时、
   step 每次搜刮增加的探索度%、loot 掉落表（遗物同为资源）、danger 每次搜刮失去一人概率、events 触发事件、onExplored 探明效果 */
Game.define('nodes', [
  // —— 第一环：近郊荒原（Stage 1 开放） ——
  { id: 'dead_wood', name: '枯木林', ring: 1, desc: '风化的胡杨树干立成一片灰白的林子，树皮下偶有耐寒菌类与草药。', travel: 15, supply: 2, searchCost: 0.5, step: 25,
    loot: [{ res: 'wood', min: 10, max: 25 }, { res: 'food', min: 2, max: 6, chance: 0.5 }, { res: 'herb', min: 1, max: 3, chance: 0.35 }, { res: 'ash', min: 1, max: 3, chance: 0.4 }] },
  { id: 'river_mouth', name: '暗河出水口', ring: 1, desc: '地下暗河在此涌出地表，带着地底余温，岸边长着耐寒黑麦草与鹅卵石。', travel: 20, supply: 3, searchCost: 1, step: 25,
    requires: { has: { wood: 20 } },
    loot: [{ res: 'food', min: 4, max: 10 }, { res: 'stone', min: 5, max: 12, chance: 0.6 }, { res: 'herb', min: 2, max: 4, chance: 0.4 }] },
  { id: 'rail_shed', name: '废弃扳道房', ring: 1, desc: '锈迹斑斑的铁轨延伸进灰雾，坍塌的木屋里残留着旧世铁件与零件。', travel: 25, supply: 3, searchCost: 1, step: 20, danger: 0.04,
    requires: { has: { stone: 10 } },
    loot: [{ res: 'iron', min: 2, max: 6, chance: 0.6 }, { res: 'coal', min: 3, max: 8, chance: 0.6 },
           { res: 'relic_governor', min: 1, max: 1, chance: 0.15 }, { res: 'relic_codebook', min: 1, max: 1, chance: 0.08 }],
    events: [{ event: 'scholar_1', chance: 0.25, once: true }] },
  { id: 'collapsed_mine', name: '坍塌煤矿', ring: 1, desc: '塌陷的旧矿口还有未采尽的露天煤层与矿工遗物。', travel: 30, supply: 4, searchCost: 1.5, step: 25, danger: 0.06,
    requires: { research: ['prospecting'] },
    loot: [{ res: 'coal', min: 8, max: 20 }, { res: 'iron', min: 1, max: 4, chance: 0.4 }, { res: 'relic_prayerbook', min: 1, max: 1, chance: 0.12 }] },
  { id: 'ash_scree', name: '白灰乱石坡', ring: 1, desc: '背风的陡峭石坡上堆积着厚达数尺的纯净白灰与风化条石。', travel: 22, supply: 3, searchCost: 1, step: 25, danger: 0.03,
    requires: { research: ['masonry_hearth'] },
    loot: [{ res: 'stone', min: 8, max: 18 }, { res: 'ash', min: 4, max: 10, chance: 0.7 }, { res: 'relic_herbarium', min: 1, max: 1, chance: 0.12 }] },
  { id: 'sunken_greenhouse', name: '倾塌的玻璃温室', ring: 1, desc: '旧世农艺试验站的半埋暖房，破碎玻璃架下竟仍顽强生长着耐寒苦艾与发光苔藓。', travel: 26, supply: 3, searchCost: 1, step: 25, danger: 0.03,
    requires: { research: ['herbalism'] },
    loot: [{ res: 'herb', min: 4, max: 10 }, { res: 'food', min: 4, max: 10, chance: 0.6 }, { res: 'ash', min: 2, max: 6, chance: 0.5 }, { res: 'relic_herbarium', min: 1, max: 1, chance: 0.16 }] },
  { id: 'milestone_post', name: '荒废路政驿站', ring: 1, desc: '旧世干线公路旁的风化补给站，倒塌的木棚与储煤箱下残留着零星铁件与通信残卷。', travel: 28, supply: 4, searchCost: 1, step: 20, danger: 0.05,
    requires: { research: ['prospecting'] },
    loot: [{ res: 'wood', min: 8, max: 18 }, { res: 'coal', min: 5, max: 12, chance: 0.65 }, { res: 'iron', min: 2, max: 5, chance: 0.5 }, { res: 'relic_codebook', min: 1, max: 1, chance: 0.18 }] },

  // —— 第二环示例：苍茫腹地（由 stage 门禁） ——
  { id: 'ruined_city', name: '风化工业城废墟', ring: 2, desc: '（第二阶段开放）', travel: 60, supply: 6, searchCost: 2, step: 10, danger: 0.1,
    requires: { stage: 2 }, loot: [{ res: 'iron', min: 10, max: 30 }, { res: 'relic_governor', min: 1, max: 1, chance: 0.3 }] },
]);
