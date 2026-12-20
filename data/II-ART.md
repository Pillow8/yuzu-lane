> ../Cozy-II/ART_DIRECTION.md 阅读副本。历史文件路径以原项目为基准。

# 柚灯里Ⅱ · 街坊与日子
## 河湾边的套色印刷

沿用一代造型研究（原目录内的 `reference/Cozy-Art.md`）。这一回，让印刷技师许渔的手艺出现在环境里。少量套色、略有错位的轮廓、棉纸般的亮面和深青色底边，贯穿招牌、车身、外套、街坊手账和可以寄出的卡片。朝窗走两步就能印第一张。第二天收到回信时，房间里多一张小纸片。

## 观察与转化

|查阅资料|在本作的尝试|
|---|---|
|[Alba 官方介绍](https://www.albawildlife.com/?lang=en) 中的夏日自由观察|把相机变成随身工具。拍摄不消耗货币，也不用达成任务。林间的猫、车站晨班、黄昏的巷子都可以随手保存。|
|[Witch Beam 的 Unpacking](https://store.steampowered.com/app/1135690/Unpacking/)|让生活用品先交代人物。小林把车挤进上下铺旁，韩梅把采光面让给植物，周岑用一整面墙听唱片。|
|[Pounce Light 在 Graphics Programming Conference 分享的 Tiny Glade 渲染方法](https://www.youtube.com/watch?v=jusWW2pPnA0)|把叶冠外缘、日照稳定和远近层次分开处理。用变形叶团、独立叶片及缓存阴影控制成本，室内外按相机需要切换。|
|[80 Level 的二维插画到三维环境案例](https://80.lv/articles/turning-a-2d-illustration-into-a-3d-environment-with-a-hand-painted-look) 和 [Creative Bloq 绘画分层方法](https://www.creativebloq.com/how-to/how-to-create-engaging-fantasy-artwork)|把每个画面拆成几层阅读。大剪影看树干、厂房双脊、车站钟楼。中景看条纹、枝叶、窗框。近处才看果蒂、扣子和布纹。|
|[Architect 对深圳南头更新的观察](https://www.architectmagazine.com/design/handshake-urbanism-urbanus-renovates-nantou-shenzhen-and-gentrifies-the-neighborhood_o/)|用近距离对望的窗、晾衣线和门口摊台表达空间紧张。旧厂一侧仍有修车与木作，同时出现书屋和版画小展。续租、夜班、托育问题留在交谈中。|
|[Game Developer 关于日常游戏声音的分析](https://www.gamedeveloper.com/audio/story-in-games-pt-2-sound-design-and-new-leaves) · [MDN Web Audio](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API)|车铃、门声、收银与印卡各有音程。站铃按人与车的距离衰减。长音之间留出空拍，雨声通过滤波打开高频。|
|[MDN MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/MediaRecorder)|独立测试上下文直接接游戏画布和自身输出总线，保留真实的等车与走路时长。|

这些是研究链接，游戏不请求外站。无其他作品的地图、人物、音轨、贴图或界面资源。

## 造型标准

- 稳定的大形优先。屋顶决定远处识别，入口和路缘决定行走尺度。16 号的水箱、二层赭红雨篷和柚枝是回家的锚点。老街檐口要窄，站前留出能看见列车的开口。临河住宅让车道与窗退到花树后面。招牌、雨篷和主色相邻而有区别。
- 奶油纸 #FFF7DF、木版 #B56C40、砖红 #A44433、孔雀青 #237678、柚黄 #FFB52A、深墨 #283E4B。老街多红与土黄，厂区用青灰压住砖色，南岸以浅墙和花粉色缓冲水的冷色。不要给每件物品加同样宽度的倒角。
- 木材顺纹拉长，灰墙做宽窄两级色差，砖裙有通缝转折，布料只留细织纹。玻璃逐窗改变暖光强弱。雨后局部路面偏冷，用程序噪声控制湿斑。水面双向高光代替高成本反射。近物保留鞋下、树下和屋脚接触阴影。
- 先画主枝再添不规则团簇。柚树外轮廓伸出果实和叶尖，常绿树窄高，河岸花树用桃粉搭奶油花斑。叶片沿中脉折弯，随时间作微小偏移。云和远山用于平视，鸟瞰时隐藏云避免遮盖街区。
- 约三头身。让袖肩、领口、拇指和鞋面连接可读。步长控制步相，左右换重心，奔跑时加快。招呼时眼睛变弯、嘴角张开，交谈时随节奏点头。职业用围裙、车包、帽型、眼镜和色块区别。
- UI 用纸片和印章形状，常驻界面只放地点、身份、钱、附近动词和少量控制。新印图案固定三张，使用相同的纸边和两到三种主色。重要信息同时给文字，关闭声音后可以独立游玩。

## 空间口径

可行走边界横向约 99 m、纵向约 95 m，含街道和受限的水面。局部坐标 +x 向东，+z 向南。老街和工坊各沿一条支巷生长，轨道在 z = −24，河道在 z ≈ 17，拱桥中心 x = ±21。街道、河岸、车站用同一场景，室内采用独立空间切换。远山、低精度街墙、两端轨道都是延景。保留历史十户的住房面积、月租和收支数据，房间为日常使用的片段，不能用它反推统计面积或真实城市状况。
