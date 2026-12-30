"use strict";

{
  const positions = [
    [[130,228],[280,237],[449,224],[114,405],[310,397],[486,406]],
    [[99,135],[242,140],[469,138],[120,400],[306,396],[472,404]],
    [[108,150],[276,158],[480,155],[109,365],[320,363],[486,375]]
  ]

  registerLevel({
    id: 1,
    slug: 'bedroom',
    name: '温馨卧室',
    chapter: '简单',
    subtitle: '卧室里的日用品',
    cover: [12,21,'#ffd5bf'],
    size: 16,
    pressure: 4,
    groups: homeGroups,
    zones: ['沙发', '窗边柜', '书架'],
    anchors: zone => positions[zone],
    backdrop: zone => furniture([1, 2, 0][zone], 1)
  })
}
