# 柚灯里Ⅴ · 灯下的小生意

门外有一盏像柚子的矮灯，门里有一张正在用的桌子。用青釉、桔黄与靛蓝的组合来认路。下半层浓彩，上半层的灰绿、土红和蜜色适当退后。使用手工绘制的矢量标记、圆角纸签、宋体标题和较小的常驻提示。角色约三头身，手部和随身物件稍放大，柜台约 0.9 米，靠背坐高约 0.45 米，门把在 1 米附近。按真实通行尺度保留门距。建筑边缘保留小倒角，强调滴水、底脚和屋檐的深浅分层，釉陶和金属靠窄亮边区分，雨棚用弯曲布边和撞色滚边。窗灯用冷暖两套颜色。近景以小叶、布纹、纸签为尺度，远景靠屋顶、高树与转角。

## 本轮查阅和应用

- [Pounce Light 的创作介绍](https://pouncelight.games/)和[道具规则](https://pouncelight.games/tiny-glade/info/)启发按构造关系组装门边小物。采用本项目自己的立面和随机序列。[小世界开发复盘](https://www.gdcvault.com/play/1026613/Independent-Games-Summit-Crafting-A)启发把路程分解为可辨的短段。
- [个性与自主决策](https://www.gdcvault.com/play/1012450/Mo)提示让个性通过选择表现。[上海便民服务周](https://www.shanghai.gov.cn/nw4411/20240131/01e04a8df3594ae9a567808c84195369.html)里进社区的修补服务、[新加坡 URA 的社区广场](https://www.ura.gov.sg/news/articles/liven-up-your-public-space-top-tips-for-a-brighter-community-plaza/)给了我按时段共享场地的思路。
- [Three.js 合并策略](https://threejs.org/manual/pages/optimize-lots-of-objects.html)与[阴影成本](https://threejs.org/manual/pages/shadows.html)用于区分固定构件、近饰和可活动人物。仍只用一张方向光阴影图。游戏内模型、图标、纹理和声响均为本项目的程序化创作，参考资料未作为资产导入。运行库授权见 dist/THREE-LICENSE.txt。

## 造型落地

|距离或空间|主色和轮廓|实机细节|
|---|---|---|
|远处|屋面、桥顶、烟囱、钟和天际线|井巷褐红，商务港青蓝，滨水宅偏陶色。屋顶设备与遮棚随门牌种子变化|
|街口|柱脚、窗台、挑牌和高低不同的棚檐|金属窄高光、木纹、错缝砖、微粒灰泥及窗内暖色用着色器模拟，玻璃没有真实折射|
|背巷|土绿叶片、爬藤、通告和晾架|临街物件按门宽比例安排，背面分配不同小景，工区使用线盘和托盘|
|近人|大头、小手、领巾、书报、手机和清扫工具|把道具挂在动作骨架上，肩和手同步，排队等车与赶路使用不同姿势|
|室内|每户自己的墙裙、腰线、布垫与照片板|决定家庭差别的线索落在桌面、床旁和空地。视觉造型与碰撞框分别管理|
|导览|深青 #153f3e、稻纸 #f6f0e2、柚黄 #ffcd76|字标结合弯杆和果灯，优先留出下方通行视野，净屏后靠檐口和灯认路|

树资产采用 5 种枝冠参数和单独的棕榈叶序。基本形从偏心分叉、垂根、针叶状窄冠、橙红点叶到深绿宽冠。复用局部几何，按地址取偏转、冠宽、嫩叶和果实，不做植物学鉴定。季节配色依空间噪声分布。日景用半球环境、暖冷方向光和局部接触暗面，傍晚加入低角度金色，入夜按空间散列设定不同熄灯时刻，凌晨仍保留少数窗灯。窗灯是作息代理量，不追踪每扇窗背后的住户。

普通视角由斜俯跟随起步，靠墙时拉近、抬高、必要时隐藏整栋遮挡建筑。对无法按整栋判断的障碍收窄局部视线裁切，避免抖动透明的颗粒。摄影脚本使用固定机位，不能享受同样的避障。贴近角色的取景会被行人挡住，选片时只换机位或等下一帧，保留全部原始批次。

## 继承的城市参考

下列来源及原设计用途来自 data/original.json 的 refs 字段。用于追溯原型，未在本轮逐条重新核验，原始设计意向可能只保留在台账中。

- [上海市民政局｜老年送餐上门试行意见](https://www.shanghai.gov.cn/gwk/search/content/1706ef6f70b54b3a9e9067bd30614be2)。政策鼓励社区食堂与配送平台衔接。用保温餐盒架和交接台把最后一段交给送餐者。

- [帕萨迪纳市｜附属住宅建设贷款](https://www.cityofpasadena.net/city-manager/news/city-of-pasadena-expands-affordable-housing-options-through-new-adu-construction-loan-program/)。面向符合条件的产权人，以建设贷款增加住房选择。利用原车库改独立住屋，牺牲室内停车位。

- [东京都｜儿童食堂与邻里联系](https://www.tokyoupdates.metro.tokyo.lg.jp/post-1356/)。报道中共餐带来超越供餐的交往机会。窄宅旁设限时开放的共餐桌和服务车。

- [巴黎市开放数据｜报刊亭](https://opendata.paris.fr/explore/assets/kiosques-de-presse/view/)。台账按位置和活动登记。街角留出新闻零售窗口和展示格，与咖啡座争取步行带。

- [伊斯灵顿｜2023–25 减废计划](https://data.london.gov.uk/download/2d7352d0-48ab-47c9-8918-ce768cafb746/11ada60f-f153-4aac-abec-9e3052614ee1/reduction-and-recycling-plan-202325-islington-final-002--ac.pdf#page=43)。行动表提出物品借用和维修活动。联排街端设置共用工具借还柜和操作台，未假定计划全部落实。

- [阿姆斯特丹市｜社区堆肥](https://www.amsterdam.nl/afval/groente-fruit-etensresten-en-tuinafval/composteren-buurt/)。居民可参与分散式蚯蚓堆肥。把收集箱、熟料槽与种植池放在共用水岸。

- [新加坡建屋局｜Lively Places 2023](https://www.hdb.gov.sg/sitecore/content/hdbinfoweb/home/managing-my-home/living-in-my-community/hdb-community-day/hdb-community-day-2023/lively-places-challenge-2023)。居民把停车楼屋顶发展为园艺场。缩至连廊外的共享育苗床和分种台。

- [巴塞罗那市｜应对高温的公共空间](https://www.barcelona.cat/internationalwelcome/en/viu-i-installat/actualitat-i-recursos/noticies/how-does-barcelona-tackle-the-heat-1653480)。公共避暑网络包含室内场所。院口增设可饮水休息的有顶公共凉亭，未将露天亭列为获认证的避暑设施。

- [弗赖堡｜2024 减废方案](https://www.freiburg.de/pb/site/Freiburg/get/params_E1602301593/2441100/Abfallvermeidungskonzept_Freiburg_2024_Web.pdf#page=86)。名录列出 Vauban 修理活动。把修车工位接到共耕院外缘，允许居民交换劳动。

- [深圳市公报｜城中村整治与租赁住房](https://www.sz.gov.cn/attachment/1/1313/1313172/10689384.pdf#page=37)。既有建筑整治和用途转换是供给路径。西巷留住小店及窄开间出租房，东侧拆建场地测试替代供给。未模拟本地物权。

- [维也纳市｜住房类型](https://www.wien.gv.at/en/housing/flat-types)。市属、补贴和私人住房制度并存。学校旁的住宅共享同一院落，不按外观标明产权。

- [纽约市规划局｜Greenpoint–Williamsburg](https://www.nyc.gov/assets/planning/download/pdf/plans/greenpoint-williamsburg/greenpointwill.pdf#page=26)。历史规划讨论开发滨水地块时的公众通达。南岸在私人花园前连续留道，跨水连接另作政策选择。

- [伦敦规划｜2021 经济章](https://www.london.gov.uk/programmes-strategies/planning/london-plan/the-london-plan-2021-online/chapter-6-economy)。工业和配送有持续空间需求。保留装卸院与北面工作室，观察职住接近和货车干扰的并存。

- [Historic England｜创意产业与遗产再用](https://historicengland.org.uk/advice/planning/our-planning-services/support/heritage-works-for-creative-businesses/)。旧建筑可承接新业态，适配有成本。锯齿厂房分期转换，保留修理铺、空仓和停用铁路线。

- [纽约交通局｜Corona Plaza 2024](https://www.nyc.gov/html/dot/html/pr2024/corona-plaza-concession-op-search.shtml)。经营管理方案曾吸收摊商、店主和社区意见。东市用成组棚摊与留通道的摊位组织，不推断经营者族裔。

- [Canary Wharf｜2024 场地与商铺导览](https://canarywharf.com/wp-content/uploads/2024/06/240619_store_guide_JUNE_composite_v54_vec.pdf#page=2)。不同层级的商业、办公及轨道服务相接。双塔共享餐饮前场，后侧保留物流和设备入口。

- [美国环保署｜港区用地](https://www.epa.gov/ports-initiative/ports-primer-52-land-use)。货运活动与邻近社区的外部性是选址问题。按距装卸区的直线距离设筛查值，不能解释成污染测量。

- [Urban Institute｜住房成本负担](https://www.urban.org/sites/default/files/2025-07/Unveiling%20the%20Economic%20Realities%20of%20AA%20and%20NHPI%20Communities_0.pdf#page=20)。以收入中住房支出比例观察约束。本案采用自订到手口径及情景加租，不用该报告中的群体收入校准模型。

- [OECD｜Divided Cities](https://www.oecd.org/en/publications/divided-cities_9789264300385-en/full-report/component-4.html)。住宅与工作集中和空间分异需要一起观察。将工作地、住处与服务入口放在同一网络，不把国家或建筑风格当作收入标签。
