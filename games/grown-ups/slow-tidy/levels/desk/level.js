"use strict";

{
  const positions = [
    [[108,150],[276,158],[480,155],[109,365],[320,363],[486,375]],
    [[130,228],[280,237],[449,224],[114,405],[310,397],[486,406]],
    [[99,135],[242,140],[469,138],[120,400],[306,396],[472,404]]
  ]

  registerLevel({
    id: 0,
    slug: 'desk',
    name: '午后书桌',
    chapter: '简单',
    subtitle: '书架与窗边柜',
    cover: [0,1,'#bce4d5'],
    size: 12,
    pressure: 3,
    groups: homeGroups,
    zones: ['书架', '沙发', '窗边柜'],
    anchors: zone => positions[zone],
    backdrop: zone => furniture([0, 1, 2][zone], 0)
  })
}
