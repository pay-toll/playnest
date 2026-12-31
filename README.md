# PlayNest

[在线试玩 PlayNest](https://pay-toll.github.io/playnest/)

家庭小游戏网站，直接打开根目录的 [index.html](index.html) 即可试玩。

## 项目结构

- `shared/` — 公共 CSS 和 JavaScript
- `assets/` — 封面图片、插画和音频
- `games/kids/` — 儿童游戏
  - `cat-chaos/` — 猫咪今日拆家，点点房间里的玩具，和橘猫一起捣蛋
  - `plush-spa/` — 绒绒洗澡澡，每只玩偶的配置在 `levels/` 下
- `games/grown-ups/` — 大朋友专区
  - `cave-run/` — 消了个命，`levels/` 每关一个文件。字母按 A、B、C 顺序标注一条无镐解，点号由固定种子填色，井号为岩壁。
  - `slow-tidy/` — 慢慢收
    - `assets/` — 游戏美术资源
    - `css/` — 界面样式
    - `js/` — 公共游戏逻辑
    - `levels/` — 每关一个目录，入口为 `level.js`
      - `desk/` — 午后书桌
      - `bedroom/` — 温馨卧室
      - `living-room/` — 周末客厅
      - `kitchen/` — 暖阳厨房
      - `dorm/` — 女生大学宿舍
      - `messy-library/` — 杂乱的图书馆
      - `bakery/` — 清晨面包房
      - `lakeside/` — 湖畔露营地
      - `art-loft/` — 阁楼画室
      - `rehearsal/` — 乐队排练室
      - `seaside/` — 海边纪念店
      - `night-room/` — 晚安卧室
- `tools/` — 资源工具
- `tests/` — 自动化检查
