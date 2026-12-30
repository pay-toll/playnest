"use strict";

{
  const positions = [
    [[99,135],[242,140],[469,138],[120,400],[306,396],[472,404]],
    [[108,150],[276,158],[480,155],[109,365],[320,363],[486,375]],
    [[130,228],[280,237],[449,224],[114,405],[310,397],[486,406]]
  ]

  registerLevel({
    id: 2,
    slug: 'living-room',
    name: '周末客厅',
    chapter: '中等',
    subtitle: '玩具和零食',
    cover: [15,13,'#c7dfef'],
    size: 20,
    pressure: 5,
    groups: homeGroups,
    zones: ['窗边柜', '书架', '沙发'],
    anchors: zone => positions[zone],
    backdrop: zone => furniture([2, 0, 1][zone], 2)
  })
}
