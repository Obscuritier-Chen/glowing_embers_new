/* 岗位：produce/consume 为「每名工人每秒」；research 为每名工人每秒推进的研究进度 */
Game.define('jobs', [
  // —— 一阶：荒野求生与基础采集岗位 ——
  { id: 'woodcutter', name: '拾荒樵夫', desc: '砍伐枯死的胡杨木并拾集柴薪。', produce: { wood: 0.25 } },
  { id: 'forager', name: '采集猎手', desc: '搜寻耐寒野果、块茎并设套捕猎荒原小兽。', produce: { food: 0.3 } },
  { id: 'quarryman', name: '采石工', desc: '在冻土裸岩与乱石坡开凿碎石。', produce: { stone: 0.2 } },
  { id: 'herbalist', name: '采药人', desc: '采摘苦艾与微光苔藓，并筛集叶片上的纯净白灰。', produce: { herb: 0.1, ash: 0.04 } },

  // —— 二阶：农耕水利与食品加工岗位 ——
  { id: 'farmer', name: '农夫', desc: '在深耕轮作农田中耕种耐寒黑麦与块茎作物。', produce: { food: 0.6 } },
  { id: 'miller', name: '磨坊工', desc: '操控风车与水轮石磨碾制麦粉，大幅提高口粮产出。', produce: { food: 0.45 } },
  { id: 'baker', name: '伙夫', desc: '以麦粉与柴火烤制黑麦面包，并熏制耐寒行军干粮。', consume: { food: 0.25, wood: 0.05 }, produce: { food: 0.55, ration: 0.08 } },
  { id: 'charcoal_burner', name: '烧炭工', desc: '在闷炭窑中以枯木低温焖烧高热燃料炭块，弥补煤脉开采不足。', consume: { wood: 0.25 }, produce: { coal: 0.14 } },

  // —— 三阶：采矿、工坊手工业与市政研究岗位 ——
  { id: 'miner', name: '矿工', desc: '在浅层煤坑中挖掘煤块，并伴生少量碎石。', produce: { coal: 0.18, stone: 0.04 } },
  { id: 'ash_sifter', name: '筛灰工', desc: '在沉降池与丝网间筛滤收集高纯度白灰。', produce: { ash: 0.12 } },
  { id: 'carpenter_job', name: '细木匠', desc: '在水力锯床与脚踏车床上将枯木加工为承重木梁。', consume: { wood: 0.22 }, produce: { plank: 0.12 } },
  { id: 'mason', name: '泥瓦石匠', desc: '在砖石窑厂以碎石与煤火烧制青砖与耐火砌块。', consume: { stone: 0.2, coal: 0.04 }, produce: { brick: 0.12 } },
  { id: 'smith', name: '高炉铁匠', desc: '在鼓风高炉中以煤火还原冶炼生铁。', consume: { coal: 0.1 }, produce: { iron: 0.08 } },
  { id: 'armorer', name: '精锻铁匠', desc: '将生铁在炉火中反复折叠锻打脱碳，千锤百炼成精铁。', consume: { iron: 0.06, coal: 0.08 }, produce: { steel: 0.05 } },
  { id: 'watchman', name: '守望哨兵', desc: '驻守石造哨塔瞭望灰原、维护防雾风灯并记录气象。', consume: { food: 0.02 }, produce: { ash: 0.03 }, research: 0.25 },
  { id: 'scholar', name: '学者', desc: '推演技术原理、研读旧世遗物并撰写研究笔记。', produce: { notes: 0.04 }, research: 1 },
  { id: 'scribe', name: '档案记录员', desc: '在聚落研究室整理实验图谱与测绘档案，专职高效产出研究笔记。', consume: { wood: 0.04 }, produce: { notes: 0.09 }, research: 0.6 },
]);
