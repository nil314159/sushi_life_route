/**
 * Calibrated cartographic layout & authentic Northern Song Imperial Postal & Canal Network (北宋官驿道与漕运水道网)
 * for the high-resolution Northern Song Topographic Relief Base Map (900 x 1200 image coordinate space).
 */

export type ThreePeriodCategory = 'pre-utai' | 'huangzhou-yuanyou' | 'south-exile';

export interface PeriodLegendMeta {
  id: ThreePeriodCategory;
  label: string;
  years: string;
  color: string;
  arrowId: string;
}

export const THREE_PERIOD_LEGEND: PeriodLegendMeta[] = [
  {
    id: 'pre-utai',
    label: '乌台诗案前轨迹',
    years: '1037–1079年',
    color: '#48882B',
    arrowId: 'arrow-pre-utai',
  },
  {
    id: 'huangzhou-yuanyou',
    label: '贬居黄州至调任兵部尚书期间轨迹',
    years: '1080–1093年',
    color: '#1A4B6E',
    arrowId: 'arrow-huangzhou-yuanyou',
  },
  {
    id: 'south-exile',
    label: '南下轨迹',
    years: '1093–1101年',
    color: '#A62B2B',
    arrowId: 'arrow-south-exile',
  },
];

export interface MapHubCity {
  id: string;
  name: string;
  modernName: string;
  /** Exact position on the 900 x 1200 portrait relief base map */
  x: number;
  y: number;
  isMajorHub?: boolean;
  labelPosition: 'left' | 'right' | 'top' | 'bottom' | 'bottom-left' | 'top-right';
  specialBadge?: string;
  /** Primary stop index (0-based in SU_SHI_STOPS) when user clicks this city hub */
  primaryStopIndex: number;
  /** All stop indices associated with this city */
  relatedStopIndices: number[];
}

export const RELIEF_MAP_CITIES: MapHubCity[] = [
  {
    id: 'meizhou',
    name: '眉州',
    modernName: '四川眉山',
    x: 226,
    y: 708,
    labelPosition: 'left',
    specialBadge: '1037年\n眉山出生',
    primaryStopIndex: 0,
    relatedStopIndices: [0],
  },
  {
    id: 'chengdu',
    name: '成都',
    modernName: '四川成都',
    x: 246,
    y: 666,
    labelPosition: 'right',
    primaryStopIndex: 0,
    relatedStopIndices: [],
  },
  {
    id: 'fengxiang',
    name: '凤翔',
    modernName: '陕西凤翔',
    x: 365,
    y: 526,
    labelPosition: 'bottom',
    primaryStopIndex: 3,
    relatedStopIndices: [3],
  },
  {
    id: 'jingzhaofu',
    name: '京兆府',
    modernName: '陕西西安',
    x: 426,
    y: 538,
    labelPosition: 'bottom',
    primaryStopIndex: 3,
    relatedStopIndices: [],
  },
  {
    id: 'ruzhou',
    name: '汝州',
    modernName: '河南汝州',
    x: 528,
    y: 520,
    labelPosition: 'left',
    primaryStopIndex: 10,
    relatedStopIndices: [],
  },
  {
    id: 'kaifeng',
    name: '开封',
    modernName: '河南开封',
    x: 592,
    y: 490,
    isMajorHub: true,
    labelPosition: 'right',
    primaryStopIndex: 1,
    relatedStopIndices: [1, 4, 12],
  },
  {
    id: 'dingzhou',
    name: '定州',
    modernName: '河北定州',
    x: 612,
    y: 306,
    labelPosition: 'right',
    primaryStopIndex: 15,
    relatedStopIndices: [15],
  },
  {
    id: 'dengzhou',
    name: '登州',
    modernName: '山东蓬莱',
    x: 742,
    y: 348,
    labelPosition: 'right',
    primaryStopIndex: 11,
    relatedStopIndices: [11],
  },
  {
    id: 'mizhou',
    name: '密州',
    modernName: '山东诸城',
    x: 696,
    y: 426,
    labelPosition: 'left',
    primaryStopIndex: 6,
    relatedStopIndices: [6],
  },
  {
    id: 'xuzhou',
    name: '徐州',
    modernName: '江苏徐州',
    x: 688,
    y: 506,
    labelPosition: 'left',
    primaryStopIndex: 7,
    relatedStopIndices: [7],
  },
  {
    id: 'yingzhou-ah',
    name: '颍州',
    modernName: '安徽阜阳',
    x: 628,
    y: 558,
    labelPosition: 'left',
    primaryStopIndex: 14,
    relatedStopIndices: [],
  },
  {
    id: 'yangzhou',
    name: '扬州',
    modernName: '江苏扬州',
    x: 762,
    y: 580,
    labelPosition: 'right',
    primaryStopIndex: 14,
    relatedStopIndices: [10, 14],
  },
  {
    id: 'changzhou',
    name: '常州',
    modernName: '江苏常州',
    x: 780,
    y: 614,
    labelPosition: 'left',
    specialBadge: '1101年\n卒于常州',
    primaryStopIndex: 19,
    relatedStopIndices: [19],
  },
  {
    id: 'huzhou',
    name: '湖州',
    modernName: '浙江湖州',
    x: 782,
    y: 654,
    labelPosition: 'left',
    primaryStopIndex: 8,
    relatedStopIndices: [8],
  },
  {
    id: 'hangzhou',
    name: '杭州',
    modernName: '浙江杭州',
    x: 798,
    y: 690,
    labelPosition: 'bottom',
    primaryStopIndex: 5,
    relatedStopIndices: [5, 13],
  },
  {
    id: 'jingzhou',
    name: '荆州',
    modernName: '湖北荆州',
    x: 520,
    y: 686,
    labelPosition: 'top',
    primaryStopIndex: 2,
    relatedStopIndices: [2],
  },
  {
    id: 'huangzhou',
    name: '黄州',
    modernName: '湖北黄冈',
    x: 626,
    y: 666,
    labelPosition: 'bottom',
    primaryStopIndex: 9,
    relatedStopIndices: [9],
  },
  {
    id: 'yingzhou-gd',
    name: '英州',
    modernName: '广东英德',
    x: 592,
    y: 922,
    labelPosition: 'left',
    primaryStopIndex: 18,
    relatedStopIndices: [18],
  },
  {
    id: 'huizhou',
    name: '惠州',
    modernName: '广东惠州',
    x: 656,
    y: 972,
    labelPosition: 'right',
    primaryStopIndex: 16,
    relatedStopIndices: [16],
  },
  {
    id: 'danzhou',
    name: '儋州',
    modernName: '海南儋州',
    x: 472,
    y: 1142,
    labelPosition: 'right',
    primaryStopIndex: 17,
    relatedStopIndices: [17],
  },
];

/**
 * Northern Song Imperial Postal & Canal Network Node Registry (北宋官驿道与水路网节点坐标库).
 * Every coordinate is calibrated to the exact river bend, mountain pass, basin, or canal lock
 * on the 900 x 1200 topographic relief base map.
 */
export interface PostalNetworkNode {
  id: string;
  name: string;
  x: number;
  y: number;
  kind: '都城州府' | '官驿递铺' | '山岭关隘' | '漕运津渡' | '渡海港口';
}

export const NORTHERN_SONG_POSTAL_NODES: Record<string, PostalNetworkNode> = {
  // 一、成都府路与川陕蜀道（金牛道·褒斜栈道）
  meizhou: { id: 'meizhou', name: '眉州', x: 226, y: 708, kind: '都城州府' },
  pengshan: { id: 'pengshan', name: '彭山', x: 236, y: 686, kind: '官驿递铺' },
  chengdu: { id: 'chengdu', name: '成都', x: 246, y: 666, kind: '都城州府' },
  hanzhou: { id: 'hanzhou', name: '汉州', x: 258, y: 648, kind: '官驿递铺' },
  mianzhou: { id: 'mianzhou', name: '绵州', x: 272, y: 632, kind: '官驿递铺' },
  zitong: { id: 'zitong', name: '梓潼', x: 284, y: 618, kind: '官驿递铺' },
  jianmenguan: { id: 'jianmenguan', name: '剑门关', x: 296, y: 604, kind: '山岭关隘' },
  lizhou: { id: 'lizhou', name: '利州', x: 312, y: 590, kind: '漕运津渡' },
  ningqiang: { id: 'ningqiang', name: '宁强', x: 324, y: 582, kind: '山岭关隘' },
  hanzhong: { id: 'hanzhong', name: '汉中', x: 338, y: 574, kind: '都城州府' },
  baocheng: { id: 'baocheng', name: '褒城', x: 344, y: 560, kind: '山岭关隘' },
  dasanguan: { id: 'dasanguan', name: '大散关', x: 354, y: 544, kind: '山岭关隘' },

  // 二、秦凤路、永兴军路与崤函关中大驿道
  fengxiang: { id: 'fengxiang', name: '凤翔', x: 365, y: 526, kind: '都城州府' },
  fufeng: { id: 'fufeng', name: '扶风', x: 384, y: 530, kind: '官驿递铺' },
  wugong: { id: 'wugong', name: '武功', x: 404, y: 534, kind: '官驿递铺' },
  jingzhaofu: { id: 'jingzhaofu', name: '京兆府', x: 426, y: 538, kind: '都城州府' },
  weinan: { id: 'weinan', name: '渭南', x: 448, y: 533, kind: '官驿递铺' },
  huazhou: { id: 'huazhou', name: '华州', x: 460, y: 528, kind: '官驿递铺' },
  tongguan: { id: 'tongguan', name: '潼关', x: 472, y: 524, kind: '山岭关隘' },
  shanzhou: { id: 'shanzhou', name: '陕州', x: 490, y: 516, kind: '漕运津渡' },
  mianchi: { id: 'mianchi', name: '渑池', x: 506, y: 510, kind: '官驿递铺' },
  xinan: { id: 'xinan', name: '新安', x: 520, y: 504, kind: '山岭关隘' },
  luoyang: { id: 'luoyang', name: '洛阳', x: 536, y: 500, kind: '都城州府' },
  gongxian: { id: 'gongxian', name: '巩县', x: 552, y: 496, kind: '官驿递铺' },
  zhengzhou: { id: 'zhengzhou', name: '郑州', x: 568, y: 493, kind: '官驿递铺' },
  zhongmu: { id: 'zhongmu', name: '中牟', x: 580, y: 491, kind: '官驿递铺' },
  kaifeng: { id: 'kaifeng', name: '开封', x: 592, y: 490, kind: '都城州府' },

  // 三、岷江与川江三峡水道
  qingshen: { id: 'qingshen', name: '青神', x: 226, y: 720, kind: '漕运津渡' },
  jiazhou: { id: 'jiazhou', name: '嘉州', x: 228, y: 734, kind: '都城州府' },
  qianwei: { id: 'qianwei', name: '犍为', x: 242, y: 750, kind: '漕运津渡' },
  rongzhou: { id: 'rongzhou', name: '戎州', x: 256, y: 766, kind: '都城州府' },
  luzhou: { id: 'luzhou', name: '泸州', x: 288, y: 762, kind: '漕运津渡' },
  jiangjin: { id: 'jiangjin', name: '江津', x: 314, y: 750, kind: '漕运津渡' },
  yuzhou: { id: 'yuzhou', name: '渝州', x: 336, y: 736, kind: '都城州府' },
  fuzhou_sc: { id: 'fuzhou_sc', name: '涪州', x: 362, y: 724, kind: '漕运津渡' },
  zhongzhou: { id: 'zhongzhou', name: '忠州', x: 384, y: 704, kind: '漕运津渡' },
  wanzhou: { id: 'wanzhou', name: '万州', x: 404, y: 686, kind: '漕运津渡' },
  kuizhou: { id: 'kuizhou', name: '夔门三峡', x: 428, y: 676, kind: '山岭关隘' },
  wuxia: { id: 'wuxia', name: '巫峡', x: 450, y: 678, kind: '山岭关隘' },
  guizhou: { id: 'guizhou', name: '归州', x: 470, y: 680, kind: '漕运津渡' },
  xiazhou: { id: 'xiazhou', name: '峡州', x: 488, y: 682, kind: '漕运津渡' },
  zhijiang: { id: 'zhijiang', name: '枝江', x: 504, y: 684, kind: '漕运津渡' },
  jingzhou: { id: 'jingzhou', name: '荆州', x: 520, y: 686, kind: '都城州府' },

  // 四、荆襄南北大驿道与京西路驿道（据苏轼嘉祐五年《南行集》实走驿站标定）
  jingmen: { id: 'jingmen', name: '荆门', x: 513, y: 656, kind: '官驿递铺' },
  yicheng: { id: 'yicheng', name: '宜城', x: 524, y: 634, kind: '官驿递铺' },
  xiangzhou: { id: 'xiangzhou', name: '襄州', x: 530, y: 610, kind: '都城州府' },
  dengzhou_hn: { id: 'dengzhou_hn', name: '邓州', x: 518, y: 586, kind: '官驿递铺' },
  nanyang: { id: 'nanyang', name: '南阳', x: 534, y: 566, kind: '都城州府' },
  fangcheng: { id: 'fangcheng', name: '方城夏路', x: 552, y: 552, kind: '山岭关隘' },
  yexian: { id: 'yexian', name: '叶县', x: 548, y: 538, kind: '官驿递铺' },
  xiangcheng: { id: 'xiangcheng', name: '襄城', x: 554, y: 524, kind: '漕运津渡' },
  ruzhou: { id: 'ruzhou', name: '汝州', x: 528, y: 520, kind: '都城州府' },
  xuzhou_hn: { id: 'xuzhou_hn', name: '许州', x: 570, y: 514, kind: '官驿递铺' },
  xinzheng: { id: 'xinzheng', name: '新郑', x: 563, y: 499, kind: '官驿递铺' },
  weishi: { id: 'weishi', name: '尉氏', x: 578, y: 493, kind: '官驿递铺' },
  chenliu: { id: 'chenliu', name: '陈留', x: 604, y: 496, kind: '官驿递铺' },
  chenzhou: { id: 'chenzhou', name: '陈州', x: 600, y: 536, kind: '官驿递铺' },
  caizhou: { id: 'caizhou', name: '蔡州', x: 594, y: 574, kind: '都城州府' },
  guangzhou_hn: { id: 'guangzhou_hn', name: '光州', x: 604, y: 610, kind: '官驿递铺' },
  mulingguan: { id: 'mulingguan', name: '木陵关', x: 612, y: 628, kind: '山岭关隘' },
  qiting: { id: 'qiting', name: '麻城岐亭', x: 618, y: 646, kind: '官驿递铺' },
  huangzhou: { id: 'huangzhou', name: '黄州', x: 626, y: 666, kind: '都城州府' },

  // 五、汴河（通济渠）、淮水、山阳渎与江南运河
  yingtianfu: { id: 'yingtianfu', name: '应天府', x: 636, y: 504, kind: '都城州府' },
  bozhou: { id: 'bozhou', name: '亳州', x: 646, y: 534, kind: '官驿递铺' },
  yingzhou_ah: { id: 'yingzhou-ah', name: '颍州', x: 628, y: 558, kind: '都城州府' },
  shouzhou: { id: 'shouzhou', name: '寿州', x: 672, y: 564, kind: '漕运津渡' },
  suzhou_ah: { id: 'suzhou_ah', name: '宿州', x: 674, y: 528, kind: '漕运津渡' },
  lingbi: { id: 'lingbi', name: '灵璧', x: 696, y: 540, kind: '漕运津渡' },
  sizhou: { id: 'sizhou', name: '泗州', x: 718, y: 554, kind: '漕运津渡' },
  huaiyin: { id: 'huaiyin', name: '淮阴', x: 734, y: 548, kind: '漕运津渡' },
  chuzhou: { id: 'chuzhou', name: '楚州', x: 748, y: 542, kind: '漕运津渡' },
  baoying: { id: 'baoying', name: '宝应', x: 753, y: 554, kind: '漕运津渡' },
  gaoyou: { id: 'gaoyou', name: '高邮', x: 757, y: 566, kind: '漕运津渡' },
  yangzhou: { id: 'yangzhou', name: '扬州', x: 762, y: 580, kind: '都城州府' },
  zhenzhou: { id: 'zhenzhou', name: '真州', x: 752, y: 590, kind: '漕运津渡' },
  runzhou: { id: 'runzhou', name: '润州金山', x: 764, y: 596, kind: '漕运津渡' },
  benniu: { id: 'benniu', name: '奔牛堰', x: 772, y: 605, kind: '漕运津渡' },
  changzhou: { id: 'changzhou', name: '常州', x: 780, y: 614, kind: '都城州府' },
  yixing: { id: 'yixing', name: '宜兴', x: 774, y: 634, kind: '漕运津渡' },
  huzhou: { id: 'huzhou', name: '湖州', x: 782, y: 654, kind: '都城州府' },
  wuxi: { id: 'wuxi', name: '无锡', x: 792, y: 625, kind: '漕运津渡' },
  suzhou_js: { id: 'suzhou_js', name: '苏州', x: 802, y: 636, kind: '都城州府' },
  wujiang: { id: 'wujiang', name: '吴江', x: 803, y: 650, kind: '漕运津渡' },
  xiuzhou: { id: 'xiuzhou', name: '秀州', x: 804, y: 664, kind: '漕运津渡' },
  chongde: { id: 'chongde', name: '崇德', x: 801, y: 677, kind: '漕运津渡' },
  hangzhou: { id: 'hangzhou', name: '杭州', x: 798, y: 690, kind: '都城州府' },

  // 六、京东路驿道（海州·密州·徐州·登州·青州·齐州）
  lianshui: { id: 'lianshui', name: '涟水军', x: 740, y: 516, kind: '官驿递铺' },
  haizhou: { id: 'haizhou', name: '海州', x: 728, y: 488, kind: '都城州府' },
  rizhao: { id: 'rizhao', name: '日照', x: 716, y: 460, kind: '官驿递铺' },
  juzhou: { id: 'juzhou', name: '莒州', x: 696, y: 454, kind: '官驿递铺' },
  mizhou: { id: 'mizhou', name: '密州', x: 696, y: 426, kind: '都城州府' },
  yizhou: { id: 'yizhou', name: '沂州', x: 680, y: 474, kind: '官驿递铺' },
  pizhou: { id: 'pizhou', name: '邳州', x: 684, y: 492, kind: '漕运津渡' },
  xuzhou: { id: 'xuzhou', name: '徐州', x: 688, y: 506, kind: '都城州府' },
  suqian: { id: 'suqian', name: '宿迁', x: 704, y: 530, kind: '漕运津渡' },
  jiaozhou: { id: 'jiaozhou', name: '胶州', x: 706, y: 402, kind: '官驿递铺' },
  laizhou: { id: 'laizhou', name: '莱州', x: 714, y: 378, kind: '都城州府' },
  huangxian: { id: 'huangxian', name: '黄县', x: 728, y: 362, kind: '官驿递铺' },
  dengzhou: { id: 'dengzhou', name: '登州', x: 742, y: 348, kind: '都城州府' },
  weizhou: { id: 'weizhou', name: '潍州', x: 684, y: 396, kind: '官驿递铺' },
  qingzhou: { id: 'qingzhou', name: '青州', x: 662, y: 404, kind: '都城州府' },
  zizhou: { id: 'zizhou', name: '淄州', x: 642, y: 412, kind: '官驿递铺' },
  qizhou: { id: 'qizhou', name: '齐州', x: 624, y: 420, kind: '都城州府' },
  yunzhou: { id: 'yunzhou', name: '郓州', x: 608, y: 448, kind: '官驿递铺' },
  caozhou: { id: 'caozhou', name: '曹州', x: 598, y: 472, kind: '官驿递铺' },

  // 七、河北西路太行东麓官驿道
  huazhou_hb: { id: 'huazhou_hb', name: '滑州白马津', x: 595, y: 464, kind: '漕运津渡' },
  tangyin: { id: 'tangyin', name: '汤阴', x: 594, y: 442, kind: '官驿递铺' },
  xiangzhou_hb: { id: 'xiangzhou_hb', name: '相州', x: 593, y: 424, kind: '都城州府' },
  cizhou: { id: 'cizhou', name: '磁州', x: 594, y: 404, kind: '官驿递铺' },
  xingzhou: { id: 'xingzhou', name: '邢州', x: 595, y: 384, kind: '官驿递铺' },
  lincheng: { id: 'lincheng', name: '临城', x: 597, y: 364, kind: '官驿递铺' },
  zhending: { id: 'zhending', name: '真定府', x: 600, y: 342, kind: '都城州府' },
  xinle: { id: 'xinle', name: '新乐', x: 606, y: 324, kind: '官驿递铺' },
  dingzhou: { id: 'dingzhou', name: '定州', x: 612, y: 306, kind: '都城州府' },

  // 八、长江中下游（黄州—庐山—金陵）与江南西路赣水十八滩驿道
  qizhou_hb: { id: 'qizhou_hb', name: '蕲州', x: 642, y: 680, kind: '漕运津渡' },
  lushan: { id: 'lushan', name: '江州·庐山', x: 656, y: 694, kind: '都城州府' },
  hukou: { id: 'hukou', name: '湖口石钟山', x: 668, y: 690, kind: '漕运津渡' },
  wangjiang: { id: 'wangjiang', name: '望江', x: 686, y: 674, kind: '漕运津渡' },
  chizhou: { id: 'chizhou', name: '池州', x: 702, y: 658, kind: '漕运津渡' },
  tongling: { id: 'tongling', name: '铜陵', x: 716, y: 645, kind: '漕运津渡' },
  taipingzhou: { id: 'taipingzhou', name: '太平州', x: 728, y: 632, kind: '漕运津渡' },
  jiangning: { id: 'jiangning', name: '江宁府', x: 738, y: 608, kind: '都城州府' },
  nankang: { id: 'nankang', name: '南康军', x: 654, y: 718, kind: '漕运津渡' },
  hongzhou: { id: 'hongzhou', name: '洪州', x: 648, y: 744, kind: '都城州府' },
  fengcheng: { id: 'fengcheng', name: '丰城', x: 642, y: 762, kind: '漕运津渡' },
  zhangshu: { id: 'zhangshu', name: '樟树镇', x: 635, y: 778, kind: '漕运津渡' },
  jizhou: { id: 'jizhou', name: '吉州', x: 626, y: 796, kind: '都城州府' },
  taihe: { id: 'taihe', name: '泰和', x: 620, y: 812, kind: '漕运津渡' },
  huangkongtan: { id: 'huangkongtan', name: '万安惶恐滩', x: 616, y: 828, kind: '山岭关隘' },
  qianzhou: { id: 'qianzhou', name: '虔州', x: 612, y: 852, kind: '都城州府' },
  nananjun: { id: 'nananjun', name: '南安军', x: 604, y: 864, kind: '官驿递铺' },
  meiguan: { id: 'meiguan', name: '大庾岭梅关', x: 598, y: 874, kind: '山岭关隘' },

  // 九、广南东路与广南西路水陆驿道（北江·东江·西江·鬼门关·雷州琼州海峡）
  nanxiong: { id: 'nanxiong', name: '南雄州', x: 596, y: 884, kind: '官驿递铺' },
  shaozhou: { id: 'shaozhou', name: '韶州', x: 594, y: 896, kind: '都城州府' },
  zhenyangxia: { id: 'zhenyangxia', name: '浈阳峡', x: 593, y: 910, kind: '山岭关隘' },
  yingzhou_gd: { id: 'yingzhou-gd', name: '英州', x: 592, y: 922, kind: '都城州府' },
  qingyuanxia: { id: 'qingyuanxia', name: '清远峡', x: 596, y: 950, kind: '山岭关隘' },
  guangzhou: { id: 'guangzhou', name: '广州', x: 602, y: 976, kind: '都城州府' },
  boluo: { id: 'boluo', name: '博罗', x: 632, y: 971, kind: '漕运津渡' },
  huizhou: { id: 'huizhou', name: '惠州', x: 656, y: 972, kind: '都城州府' },
  sanshui: { id: 'sanshui', name: '三水', x: 588, y: 974, kind: '漕运津渡' },
  duanzhou: { id: 'duanzhou', name: '端州', x: 572, y: 972, kind: '漕运津渡' },
  kangzhou: { id: 'kangzhou', name: '康州', x: 554, y: 968, kind: '漕运津渡' },
  wuzhou: { id: 'wuzhou', name: '梧州', x: 538, y: 964, kind: '都城州府' },
  tengzhou: { id: 'tengzhou', name: '藤州', x: 518, y: 970, kind: '漕运津渡' },
  rongzhou_gx: { id: 'rongzhou_gx', name: '容州', x: 504, y: 978, kind: '官驿递铺' },
  guimenguan: { id: 'guimenguan', name: '北流鬼门关', x: 492, y: 986, kind: '山岭关隘' },
  yulinzhou: { id: 'yulinzhou', name: '郁林州', x: 478, y: 1002, kind: '官驿递铺' },
  bobai: { id: 'bobai', name: '博白', x: 468, y: 1014, kind: '漕运津渡' },
  lianzhou: { id: 'lianzhou', name: '廉州', x: 458, y: 1026, kind: '渡海港口' },
  suixi: { id: 'suixi', name: '遂溪', x: 472, y: 1044, kind: '官驿递铺' },
  leizhou: { id: 'leizhou', name: '雷州', x: 482, y: 1062, kind: '都城州府' },
  xuwen: { id: 'xuwen', name: '徐闻递角场', x: 486, y: 1092, kind: '渡海港口' },
  qiongzhou: { id: 'qiongzhou', name: '琼州', x: 498, y: 1114, kind: '渡海港口' },
  chengmai: { id: 'chengmai', name: '澄迈', x: 486, y: 1122, kind: '官驿递铺' },
  lingao: { id: 'lingao', name: '临高', x: 478, y: 1130, kind: '官驿递铺' },
  danzhou: { id: 'danzhou', name: '儋州', x: 472, y: 1142, kind: '都城州府' },
};

/**
 * Converts an ordered sequence of [x, y] historical post-road and waterway waypoints
 * on the 900x1200 relief map into a terrain-hugging, zero-overshoot SVG Cubic Bézier ('M ... C ...') path
 * that passes directly through every historical postal node.
 */
export function buildHistoricalRoutePath(
  waypoints: [number, number][],
  tension = 0.2
): string {
  if (waypoints.length === 0) return '';
  if (waypoints.length === 1) {
    return `M ${waypoints[0][0]} ${waypoints[0][1]}`;
  }
  if (waypoints.length === 2) {
    return `M ${waypoints[0][0]} ${waypoints[0][1]} L ${waypoints[1][0]} ${waypoints[1][1]}`;
  }

  const n = waypoints.length;
  const outTangents: [number, number][] = [];
  const inTangents: [number, number][] = [];

  for (let i = 0; i < n; i++) {
    if (i === 0) {
      const dx = waypoints[1][0] - waypoints[0][0];
      const dy = waypoints[1][1] - waypoints[0][1];
      const len = Math.hypot(dx, dy) || 1;
      const u: [number, number] = [dx / len, dy / len];
      inTangents.push(u);
      outTangents.push(u);
    } else if (i === n - 1) {
      const dx = waypoints[n - 1][0] - waypoints[n - 2][0];
      const dy = waypoints[n - 1][1] - waypoints[n - 2][1];
      const len = Math.hypot(dx, dy) || 1;
      const u: [number, number] = [dx / len, dy / len];
      inTangents.push(u);
      outTangents.push(u);
    } else {
      const dxIn = waypoints[i][0] - waypoints[i - 1][0];
      const dyIn = waypoints[i][1] - waypoints[i - 1][1];
      const lenIn = Math.hypot(dxIn, dyIn) || 1;
      const uIn: [number, number] = [dxIn / lenIn, dyIn / lenIn];

      const dxOut = waypoints[i + 1][0] - waypoints[i][0];
      const dyOut = waypoints[i + 1][1] - waypoints[i][1];
      const lenOut = Math.hypot(dxOut, dyOut) || 1;
      const uOut: [number, number] = [dxOut / lenOut, dyOut / lenOut];

      const dot = uIn[0] * uOut[0] + uIn[1] * uOut[1];
      if (dot < -0.15) {
        inTangents.push(uIn);
        outTangents.push(uOut);
      } else {
        const tx = uIn[0] + uOut[0];
        const ty = uIn[1] + uOut[1];
        const tLen = Math.hypot(tx, ty) || 1;
        const shared: [number, number] = [tx / tLen, ty / tLen];
        inTangents.push(shared);
        outTangents.push(shared);
      }
    }
  }

  const fmt = (val: number) => Number(val.toFixed(1));
  const parts: string[] = [`M ${fmt(waypoints[0][0])} ${fmt(waypoints[0][1])}`];

  for (let i = 0; i < n - 1; i++) {
    const p0 = waypoints[i];
    const p1 = waypoints[i + 1];
    const segLen = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const handle = segLen * tension;

    const t0 = outTangents[i];
    const t1 = inTangents[i + 1];

    const c1x = fmt(p0[0] + t0[0] * handle);
    const c1y = fmt(p0[1] + t0[1] * handle);
    const c2x = fmt(p1[0] - t1[0] * handle);
    const c2y = fmt(p1[1] - t1[1] * handle);

    parts.push(`C ${c1x} ${c1y}, ${c2x} ${c2y}, ${fmt(p1[0])} ${fmt(p1[1])}`);
  }

  return parts.join(' ');
}

/**
 * Resolves an ordered array of postal node IDs from `NORTHERN_SONG_POSTAL_NODES`
 * into coordinates, station names, and a terrain-hugging SVG path string.
 * Supports an optional micro-offset (in px) on interior nodes so parallel journeys
 * along the same trunk corridor remain individually visible while following the exact trunk geometry.
 */
export function tracePostalNetworkRoute(
  nodeIds: string[],
  interiorOffset: [number, number] = [0, 0]
): {
  waypoints: [number, number][];
  waypointNames: string[];
  d: string;
} {
  const waypoints: [number, number][] = [];
  const waypointNames: string[] = [];

  nodeIds.forEach((id, idx) => {
    const node = NORTHERN_SONG_POSTAL_NODES[id];
    if (!node) {
      throw new Error(`Unknown Northern Song postal node ID: ${id}`);
    }
    const isEndpoint = idx === 0 || idx === nodeIds.length - 1;
    // Also do not offset major stop turnarounds (kaifeng, meizhou, yingzhou_ah, changzhou)
    const isFixedHub =
      isEndpoint ||
      id === 'kaifeng' ||
      id === 'meizhou' ||
      id === 'ruzhou' ||
      id === 'yingzhou_ah' ||
      id === 'changzhou';
    const x = isFixedHub
      ? node.x
      : Number((node.x + interiorOffset[0]).toFixed(1));
    const y = isFixedHub
      ? node.y
      : Number((node.y + interiorOffset[1]).toFixed(1));
    waypoints.push([x, y]);
    waypointNames.push(node.name);
  });

  return {
    waypoints,
    waypointNames,
    d: buildHistoricalRoutePath(waypoints, 0.18),
  };
}

/**
 * Major Northern Song Trunk Postal Roads & Canal Waterways (北宋主干驿道与漕运水系网络)
 */
export interface PostalTrunkRoute {
  id: string;
  name: string;
  routeType: '官驿陆路' | '漕运水道' | '江海航路';
  nodeIds: string[];
  coordinates: [number, number][];
  d: string;
}

const RAW_POSTAL_TRUNKS: {
  id: string;
  name: string;
  routeType: '官驿陆路' | '漕运水道' | '江海航路';
  nodeIds: string[];
}[] = [
  {
    id: 'trunk-qinshu-xiaohan',
    name: '金牛褒斜蜀道 · 关中崤函大驿道',
    routeType: '官驿陆路',
    nodeIds: [
      'meizhou',
      'pengshan',
      'chengdu',
      'hanzhou',
      'mianzhou',
      'zitong',
      'jianmenguan',
      'lizhou',
      'ningqiang',
      'hanzhong',
      'baocheng',
      'dasanguan',
      'fengxiang',
      'fufeng',
      'wugong',
      'jingzhaofu',
      'weinan',
      'huazhou',
      'tongguan',
      'shanzhou',
      'mianchi',
      'xinan',
      'luoyang',
      'gongxian',
      'zhengzhou',
      'zhongmu',
      'kaifeng',
    ],
  },
  {
    id: 'trunk-minjiang-sanxia',
    name: '岷江 · 川江三峡黄金水道',
    routeType: '漕运水道',
    nodeIds: [
      'meizhou',
      'qingshen',
      'jiazhou',
      'qianwei',
      'rongzhou',
      'luzhou',
      'jiangjin',
      'yuzhou',
      'fuzhou_sc',
      'zhongzhou',
      'wanzhou',
      'kuizhou',
      'wuxia',
      'guizhou',
      'xiazhou',
      'zhijiang',
      'jingzhou',
    ],
  },
  {
    id: 'trunk-jingxiang-road',
    name: '荆襄南北官驿道（南阳盆地·方城夏路·许郑驿道）',
    routeType: '官驿陆路',
    nodeIds: [
      'jingzhou',
      'jingmen',
      'yicheng',
      'xiangzhou',
      'dengzhou_hn',
      'nanyang',
      'fangcheng',
      'yexian',
      'xiangcheng',
      'xuzhou_hn',
      'xinzheng',
      'weishi',
      'kaifeng',
    ],
  },
  {
    id: 'trunk-bian-jiangnan-canal',
    name: '汴河（通济渠） · 山阳渎 · 江南运河漕路',
    routeType: '漕运水道',
    nodeIds: [
      'kaifeng',
      'chenliu',
      'yingtianfu',
      'suzhou_ah',
      'lingbi',
      'sizhou',
      'huaiyin',
      'chuzhou',
      'baoying',
      'gaoyou',
      'yangzhou',
      'runzhou',
      'benniu',
      'changzhou',
      'wuxi',
      'suzhou_js',
      'wujiang',
      'xiuzhou',
      'chongde',
      'hangzhou',
    ],
  },
  {
    id: 'trunk-jingdong-coastal',
    name: '淮海盐漕道 · 京东海州密州胶莱登州驿道',
    routeType: '官驿陆路',
    nodeIds: [
      'chuzhou',
      'lianshui',
      'haizhou',
      'rizhao',
      'juzhou',
      'mizhou',
      'jiaozhou',
      'laizhou',
      'huangxian',
      'dengzhou',
    ],
  },
  {
    id: 'trunk-jingdong-qingqi',
    name: '京东东路青齐入京大驿道',
    routeType: '官驿陆路',
    nodeIds: [
      'dengzhou',
      'huangxian',
      'laizhou',
      'weizhou',
      'qingzhou',
      'zizhou',
      'qizhou',
      'yunzhou',
      'caozhou',
      'kaifeng',
    ],
  },
  {
    id: 'trunk-jingdong-yishu-sishui',
    name: '京东沂沭驿道 · 泗水漕道',
    routeType: '官驿陆路',
    nodeIds: [
      'mizhou',
      'juzhou',
      'yizhou',
      'pizhou',
      'xuzhou',
      'suqian',
      'sizhou',
    ],
  },
  {
    id: 'trunk-jingxi-caizhou-huangzhou',
    name: '京西陈蔡麻城驿道',
    routeType: '官驿陆路',
    nodeIds: [
      'kaifeng',
      'chenzhou',
      'caizhou',
      'guangzhou_hn',
      'mulingguan',
      'qiting',
      'huangzhou',
    ],
  },
  {
    id: 'trunk-jingxi-ruying-huai',
    name: '京西汝颍 · 长淮漕道',
    routeType: '漕运水道',
    nodeIds: [
      'ruzhou',
      'xuzhou_hn',
      'chenzhou',
      'bozhou',
      'yingzhou_ah',
      'shouzhou',
      'sizhou',
    ],
  },
  {
    id: 'trunk-hebei-west',
    name: '河北西路太行东麓官驿道',
    routeType: '官驿陆路',
    nodeIds: [
      'kaifeng',
      'huazhou_hb',
      'tangyin',
      'xiangzhou_hb',
      'cizhou',
      'xingzhou',
      'lincheng',
      'zhending',
      'xinle',
      'dingzhou',
    ],
  },
  {
    id: 'trunk-yangtze-lower',
    name: '长江中下游（黄州—庐山—金陵—京口）黄金水道',
    routeType: '漕运水道',
    nodeIds: [
      'huangzhou',
      'qizhou_hb',
      'lushan',
      'hukou',
      'wangjiang',
      'chizhou',
      'tongling',
      'taipingzhou',
      'jiangning',
      'zhenzhou',
      'runzhou',
    ],
  },
  {
    id: 'trunk-ganjiang-meiguan',
    name: '鄱阳湖 · 赣江十八滩 · 大庾岭梅关 · 北江东江道',
    routeType: '漕运水道',
    nodeIds: [
      'lushan',
      'hukou',
      'nankang',
      'hongzhou',
      'fengcheng',
      'zhangshu',
      'jizhou',
      'taihe',
      'huangkongtan',
      'qianzhou',
      'nananjun',
      'meiguan',
      'nanxiong',
      'shaozhou',
      'zhenyangxia',
      'yingzhou_gd',
      'qingyuanxia',
      'guangzhou',
      'boluo',
      'huizhou',
    ],
  },
  {
    id: 'trunk-lingnan-xijiang-hainan',
    name: '西江水道 · 鬼门关南流江驿道 · 雷州琼州海峡海路',
    routeType: '江海航路',
    nodeIds: [
      'guangzhou',
      'sanshui',
      'duanzhou',
      'kangzhou',
      'wuzhou',
      'tengzhou',
      'rongzhou_gx',
      'guimenguan',
      'yulinzhou',
      'bobai',
      'lianzhou',
      'suixi',
      'leizhou',
      'xuwen',
      'qiongzhou',
      'chengmai',
      'lingao',
      'danzhou',
    ],
  },
];

export const NORTHERN_SONG_POSTAL_NETWORK: PostalTrunkRoute[] =
  RAW_POSTAL_TRUNKS.map((trunk) => {
    const traced = tracePostalNetworkRoute(trunk.nodeIds);
    return {
      ...trunk,
      coordinates: traced.waypoints,
      d: traced.d,
    };
  });

/**
 * Key Northern Song historical post-stations (驿站), mountain passes (关隘), and ferry junctions (津渡)
 * situated along Su Shi's authentic travel routes. Rendered as distinct cartographic pass/post markers.
 */
export interface HistoricalPostWaypoint {
  id: string;
  name: string;
  category: '关隘' | '漕津' | '驿站' | '海渡';
  x: number;
  y: number;
  labelPosition: 'left' | 'right' | 'top' | 'bottom';
  /** Destination stop indices (1..19) whose route passes through this station/pass */
  legIndices: number[];
}

export const HISTORICAL_POST_WAYPOINTS: HistoricalPostWaypoint[] = [
  {
    id: 'wp-jianmenguan',
    name: '剑门关',
    category: '关隘',
    x: NORTHERN_SONG_POSTAL_NODES.jianmenguan.x,
    y: NORTHERN_SONG_POSTAL_NODES.jianmenguan.y,
    labelPosition: 'left',
    legIndices: [1, 2],
  },
  {
    id: 'wp-hanzhong',
    name: '汉中',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.hanzhong.x,
    y: NORTHERN_SONG_POSTAL_NODES.hanzhong.y,
    labelPosition: 'left',
    legIndices: [1, 2],
  },
  {
    id: 'wp-tongguan',
    name: '潼关',
    category: '关隘',
    x: NORTHERN_SONG_POSTAL_NODES.tongguan.x,
    y: NORTHERN_SONG_POSTAL_NODES.tongguan.y,
    labelPosition: 'top',
    legIndices: [1, 2, 3, 4],
  },
  {
    id: 'wp-luoyang',
    name: '洛阳',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.luoyang.x,
    y: NORTHERN_SONG_POSTAL_NODES.luoyang.y,
    labelPosition: 'top',
    legIndices: [1, 2, 3, 4],
  },
  {
    id: 'wp-jiazhou',
    name: '嘉州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.jiazhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.jiazhou.y,
    labelPosition: 'left',
    legIndices: [2],
  },
  {
    id: 'wp-rongzhou',
    name: '戎州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.rongzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.rongzhou.y,
    labelPosition: 'bottom',
    legIndices: [2],
  },
  {
    id: 'wp-yuzhou',
    name: '渝州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.yuzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.yuzhou.y,
    labelPosition: 'bottom',
    legIndices: [2],
  },
  {
    id: 'wp-kuizhou',
    name: '夔门三峡',
    category: '关隘',
    x: NORTHERN_SONG_POSTAL_NODES.kuizhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.kuizhou.y,
    labelPosition: 'top',
    legIndices: [2],
  },
  {
    id: 'wp-xiangzhou',
    name: '襄州',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.xiangzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.xiangzhou.y,
    labelPosition: 'left',
    legIndices: [3],
  },
  {
    id: 'wp-fangcheng',
    name: '方城夏路',
    category: '关隘',
    x: NORTHERN_SONG_POSTAL_NODES.fangcheng.x,
    y: NORTHERN_SONG_POSTAL_NODES.fangcheng.y,
    labelPosition: 'right',
    legIndices: [3],
  },
  {
    id: 'wp-caizhou',
    name: '蔡州',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.caizhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.caizhou.y,
    labelPosition: 'left',
    legIndices: [9],
  },
  {
    id: 'wp-yingtianfu',
    name: '应天府',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.yingtianfu.x,
    y: NORTHERN_SONG_POSTAL_NODES.yingtianfu.y,
    labelPosition: 'top',
    legIndices: [5, 9, 13, 15],
  },
  {
    id: 'wp-sizhou',
    name: '泗州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.sizhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.sizhou.y,
    labelPosition: 'left',
    legIndices: [5, 8, 9, 13, 14, 15, 16],
  },
  {
    id: 'wp-chuzhou',
    name: '楚州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.chuzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.chuzhou.y,
    labelPosition: 'right',
    legIndices: [5, 6, 11, 13],
  },
  {
    id: 'wp-haizhou',
    name: '海州',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.haizhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.haizhou.y,
    labelPosition: 'right',
    legIndices: [6, 11],
  },
  {
    id: 'wp-qingzhou',
    name: '青州',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.qingzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.qingzhou.y,
    labelPosition: 'top',
    legIndices: [12],
  },
  {
    id: 'wp-qizhou',
    name: '齐州',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.qizhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.qizhou.y,
    labelPosition: 'left',
    legIndices: [12],
  },
  {
    id: 'wp-zhending',
    name: '真定府',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.zhending.x,
    y: NORTHERN_SONG_POSTAL_NODES.zhending.y,
    labelPosition: 'left',
    legIndices: [15, 16],
  },
  {
    id: 'wp-jiangning',
    name: '江宁府',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.jiangning.x,
    y: NORTHERN_SONG_POSTAL_NODES.jiangning.y,
    labelPosition: 'left',
    legIndices: [10, 16, 19],
  },
  {
    id: 'wp-lushan',
    name: '江州·庐山',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.lushan.x,
    y: NORTHERN_SONG_POSTAL_NODES.lushan.y,
    labelPosition: 'left',
    legIndices: [10, 16, 19],
  },
  {
    id: 'wp-hongzhou',
    name: '洪州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.hongzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.hongzhou.y,
    labelPosition: 'right',
    legIndices: [16, 19],
  },
  {
    id: 'wp-jizhou',
    name: '吉州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.jizhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.jizhou.y,
    labelPosition: 'left',
    legIndices: [16, 19],
  },
  {
    id: 'wp-qianzhou',
    name: '虔州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.qianzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.qianzhou.y,
    labelPosition: 'right',
    legIndices: [16, 19],
  },
  {
    id: 'wp-meiguan',
    name: '大庾岭梅关',
    category: '关隘',
    x: NORTHERN_SONG_POSTAL_NODES.meiguan.x,
    y: NORTHERN_SONG_POSTAL_NODES.meiguan.y,
    labelPosition: 'left',
    legIndices: [16, 19],
  },
  {
    id: 'wp-guangzhou',
    name: '广州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.guangzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.guangzhou.y,
    labelPosition: 'bottom',
    legIndices: [16, 17, 18],
  },
  {
    id: 'wp-wuzhou',
    name: '梧州',
    category: '漕津',
    x: NORTHERN_SONG_POSTAL_NODES.wuzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.wuzhou.y,
    labelPosition: 'top',
    legIndices: [17, 18],
  },
  {
    id: 'wp-lianzhou',
    name: '廉州',
    category: '驿站',
    x: NORTHERN_SONG_POSTAL_NODES.lianzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.lianzhou.y,
    labelPosition: 'left',
    legIndices: [17, 18],
  },
  {
    id: 'wp-xuwen',
    name: '徐闻渡口',
    category: '海渡',
    x: NORTHERN_SONG_POSTAL_NODES.xuwen.x,
    y: NORTHERN_SONG_POSTAL_NODES.xuwen.y,
    labelPosition: 'left',
    legIndices: [17, 18],
  },
  {
    id: 'wp-qiongzhou',
    name: '琼州',
    category: '海渡',
    x: NORTHERN_SONG_POSTAL_NODES.qiongzhou.x,
    y: NORTHERN_SONG_POSTAL_NODES.qiongzhou.y,
    labelPosition: 'right',
    legIndices: [17, 18],
  },
];

/**
 * Maps each of the 20 chronological stops (index 0..19) to its unique destination [x, y] on the 900x1200 relief map
 * (matching the exact endpoint of each stop's trajectory arc).
 */
export const STOP_RELIEF_COORDS: [number, number][] = [
  [226, 708], // #1 眉州 (起点)
  [592, 490], // #2 东京开封府
  [520, 686], // #3 嘉州·三峡·江陵 (荆州)
  [365, 526], // #4 凤翔府
  [592, 490], // #5 还朝汴京 (开封)
  [798, 690], // #6 杭州（首任）
  [696, 426], // #7 密州
  [688, 506], // #8 徐州
  [782, 654], // #9 湖州
  [626, 666], // #10 黄州（东坡）
  [762, 580], // #11 量移汝州 · 庐山 · 于扬州上表乞常州居住
  [742, 348], // #12 登州
  [592, 490], // #13 元祐翰林 (开封)
  [798, 690], // #14 杭州（知州）
  [762, 580], // #15 颍州 · 扬州
  [612, 306], // #16 定州
  [656, 972], // #17 南迁英州 · 贬惠州安置
  [472, 1142], // #18 儋州（海南）
  [592, 922], // #19 渡海北归 · 英州
  [780, 614], // #20 常州终老
];

/**
 * Deterministic 1-to-1 mapping from each stop index (0..19) to the single target city ID
 * on the Northern Song relief map. Prevents any historical or waypoint city from co-highlighting.
 */
export const STOP_TARGET_CITY_ID: readonly string[] = [
  'meizhou',     // #1 (index 0) 眉州
  'kaifeng',     // #2 (index 1) 东京开封府
  'jingzhou',    // #3 (index 2) 嘉州·三峡·江陵 (荆州)
  'fengxiang',   // #4 (index 3) 凤翔府
  'kaifeng',     // #5 (index 4) 还朝汴京 (开封)
  'hangzhou',    // #6 (index 5) 杭州（首任）
  'mizhou',      // #7 (index 6) 密州
  'xuzhou',      // #8 (index 7) 徐州
  'huzhou',      // #9 (index 8) 湖州
  'huangzhou',   // #10 (index 9) 黄州（东坡）
  'yangzhou',    // #11 (index 10) 量移汝州 · 庐山 · 于扬州上表乞常州居住
  'dengzhou',    // #12 (index 11) 登州
  'kaifeng',     // #13 (index 12) 元祐翰林 (开封)
  'hangzhou',    // #14 (index 13) 杭州（知州）
  'yangzhou',    // #15 (index 14) 颍州 · 扬州
  'dingzhou',    // #16 (index 15) 定州
  'huizhou',     // #17 (index 16) 惠州
  'danzhou',     // #18 (index 17) 儋州（海南）
  'yingzhou-gd', // #19 (index 18) 渡海北归 · 英州
  'changzhou',   // #20 (index 19) 常州终老
];

/**
 * Returns the single target city ID that should highlight when path deduction finishes
 * (legProgress >= 0.995 or at initial stop 0), or null while the traveler dot is in transit.
 */
export function getActiveTargetCityId(
  activeStopIndex: number,
  legProgress: number
): string | null {
  if (activeStopIndex < 0 || activeStopIndex >= STOP_TARGET_CITY_ID.length) {
    return null;
  }
  if (activeStopIndex > 0 && legProgress < 0.995) {
    return null;
  }
  return STOP_TARGET_CITY_ID[activeStopIndex] ?? null;
}

export interface CurvedTrajectoryArc {
  id: string;
  /** Index of the destination stop (1..19) in SU_SHI_STOPS */
  toStopIndex: number;
  period: ThreePeriodCategory;
  label: string;
  /** Historical Northern Song post-road & waterway corridor title */
  corridorName: string;
  /** Historical geographical route commentary */
  routeDescription: string;
  /** Ordered IDs of nodes in NORTHERN_SONG_POSTAL_NODES traversed by this leg */
  postalNodeIds: string[];
  /** Ordered sequence of [x, y] historical waypoints on the 900x1200 relief map */
  waypoints: [number, number][];
  /** Matching historical station/pass names for each waypoint in `waypoints` */
  waypointNames: string[];
  /** Authentic multi-waypoint SVG cubic Bézier path hugging the Northern Song postal network */
  d: string;
  /** Smooth companion path strictly for left-to-right readable <textPath> rendering */
  textPathD?: string;
  textOffset?: string;
}

interface PostalLegDefinition {
  id: string;
  toStopIndex: number;
  period: ThreePeriodCategory;
  label: string;
  corridorName: string;
  routeDescription: string;
  postalNodeIds: string[];
  /** Tiny parallel offset [dx, dy] on shared corridor segments so bidirectional routes stay legible */
  interiorOffset?: [number, number];
  textPathD: string;
  textOffset?: string;
}

const POSTAL_LEG_DEFINITIONS: PostalLegDefinition[] = [
  {
    id: 'arc-1-kaifeng',
    toStopIndex: 1,
    period: 'pre-utai',
    label: '1056年，循金牛褒斜蜀道与崤函驿道赴汴梁应试',
    corridorName: '金牛蜀道 · 褒斜栈道 · 崤函大驿道',
    routeDescription:
      '自眉州经彭山、成都北上，循金牛道过汉州、绵州、梓潼出剑门关至利州、汉中，由褒城过褒斜栈道翻大散关抵凤翔，顺渭水官驿过扶风、武功、京兆府、渭南、华州出潼关，经陕州、渑池、新安、西京洛阳、巩县、郑州、中牟抵东京开封府。',
    postalNodeIds: [
      'meizhou',
      'pengshan',
      'chengdu',
      'hanzhou',
      'mianzhou',
      'zitong',
      'jianmenguan',
      'lizhou',
      'ningqiang',
      'hanzhong',
      'baocheng',
      'dasanguan',
      'fengxiang',
      'fufeng',
      'wugong',
      'jingzhaofu',
      'weinan',
      'huazhou',
      'tongguan',
      'shanzhou',
      'mianchi',
      'xinan',
      'luoyang',
      'gongxian',
      'zhengzhou',
      'zhongmu',
      'kaifeng',
    ],
    interiorOffset: [0, 0],
    textPathD: 'M 246 666 C 292 586, 355 520, 472 518 C 520 502, 558 492, 592 490',
    textOffset: '6%',
  },
  {
    id: 'arc-2-jingzhou',
    toStopIndex: 2,
    period: 'pre-utai',
    label: '1057年循秦蜀驿道返川 · 1059年顺岷江三峡抵荆州',
    corridorName: '崤函秦蜀驿道 · 岷江川江三峡黄金水道',
    routeDescription:
      '1057年自汴京星夜循崤函关中大驿道与金牛蜀道返眉州奔母丧；1059年服阕自眉州顺岷江南下，过青神、嘉州、犍为、戎州汇入长江，循川江过泸州、江津、渝州、涪州、忠州、万州，穿夔门瞿塘峡、巫峡、归州、峡州、枝江抵荆州（江陵府）。',
    postalNodeIds: [
      'kaifeng',
      'zhongmu',
      'zhengzhou',
      'gongxian',
      'luoyang',
      'xinan',
      'mianchi',
      'shanzhou',
      'tongguan',
      'huazhou',
      'weinan',
      'jingzhaofu',
      'wugong',
      'fufeng',
      'fengxiang',
      'dasanguan',
      'baocheng',
      'hanzhong',
      'ningqiang',
      'lizhou',
      'jianmenguan',
      'zitong',
      'mianzhou',
      'hanzhou',
      'chengdu',
      'pengshan',
      'meizhou',
      'qingshen',
      'jiazhou',
      'qianwei',
      'rongzhou',
      'luzhou',
      'jiangjin',
      'yuzhou',
      'fuzhou_sc',
      'zhongzhou',
      'wanzhou',
      'kuizhou',
      'wuxia',
      'guizhou',
      'xiazhou',
      'zhijiang',
      'jingzhou',
    ],
    interiorOffset: [1.5, 2.2],
    textPathD: 'M 232 742 C 288 776, 376 712, 435 678 C 470 678, 495 682, 520 686',
    textOffset: '6%',
  },
  {
    id: 'arc-3-fengxiang',
    toStopIndex: 3,
    period: 'pre-utai',
    label: '1060年循荆襄方城夏路返京 · 1061年走崤函道过渑池赴凤翔',
    corridorName: '荆襄方城夏路官驿道 · 渑池崤函关中驿道',
    routeDescription:
      '1059年冬至1060年春（《南行集》），自荆州弃舟走荆襄官驿道，经荆门（作《荆门惠泉》）、宜城、襄州（游隆中）渡汉水，向西北入南阳盆地经邓州，再折东北沿白河经南阳、穿伏牛与桐柏山间“方城夏路”隘口，过叶县、襄城渡汝水至许州，北上新郑（过溱洧）、折东经尉氏返汴京；1061年冬赴任凤翔签判，循崤函驿道西行经郑州、洛阳、渑池、潼关、京兆府抵凤翔。',
    postalNodeIds: [
      'jingzhou',
      'jingmen',
      'yicheng',
      'xiangzhou',
      'dengzhou_hn',
      'nanyang',
      'fangcheng',
      'yexian',
      'xiangcheng',
      'xuzhou_hn',
      'xinzheng',
      'weishi',
      'kaifeng',
      'zhongmu',
      'zhengzhou',
      'gongxian',
      'luoyang',
      'xinan',
      'mianchi',
      'shanzhou',
      'tongguan',
      'huazhou',
      'weinan',
      'jingzhaofu',
      'wugong',
      'fufeng',
      'fengxiang',
    ],
    interiorOffset: [0, -2.2],
    textPathD: 'M 520 686 C 528 620, 542 552, 592 490',
    textOffset: '8%',
  },
  {
    id: 'arc-4-kaifeng-return',
    toStopIndex: 4,
    period: 'pre-utai',
    label: '1065年循渭水崤函驿道还朝任直史馆',
    corridorName: '关中渭水官驿道 · 崤函东归京畿道',
    routeDescription:
      '凤翔任满循关中渭水驿道东归，经扶风、武功、京兆府、渭南、华州、潼关、陕州、渑池、新安、西京洛阳、巩县、郑州、中牟还朝东京开封府。',
    postalNodeIds: [
      'fengxiang',
      'fufeng',
      'wugong',
      'jingzhaofu',
      'weinan',
      'huazhou',
      'tongguan',
      'shanzhou',
      'mianchi',
      'xinan',
      'luoyang',
      'gongxian',
      'zhengzhou',
      'zhongmu',
      'kaifeng',
    ],
    interiorOffset: [0, -4.5],
    textPathD: 'M 365 520 C 430 518, 510 482, 592 484',
    textOffset: '10%',
  },
  {
    id: 'arc-5-hangzhou1',
    toStopIndex: 5,
    period: 'pre-utai',
    label: '1071年，顺汴河通济渠、山阳渎与江南运河赴任杭州通判',
    corridorName: '汴河（通济渠） · 山阳渎 · 江南运河漕路',
    routeDescription:
      '熙宁四年自汴京乘舟顺汴河东南下，经陈留、应天府（商丘）、宿州、灵璧、泗州入淮，转淮南山阳渎过淮阴、楚州、宝应、高邮、扬州，自润州渡长江入江南运河，经奔牛堰、常州、无锡、苏州、吴江、秀州、崇德抵杭州。',
    postalNodeIds: [
      'kaifeng',
      'chenliu',
      'yingtianfu',
      'suzhou_ah',
      'lingbi',
      'sizhou',
      'huaiyin',
      'chuzhou',
      'baoying',
      'gaoyou',
      'yangzhou',
      'runzhou',
      'benniu',
      'changzhou',
      'wuxi',
      'suzhou_js',
      'wujiang',
      'xiuzhou',
      'chongde',
      'hangzhou',
    ],
    interiorOffset: [0, 0],
    textPathD: 'M 592 490 C 668 518, 736 558, 798 690',
    textOffset: '12%',
  },
  {
    id: 'arc-6-mizhou',
    toStopIndex: 6,
    period: 'pre-utai',
    label: '1074年，由江南运河经楚州、海州京东驿道知密州',
    corridorName: '江南运河 · 淮海盐漕道 · 京东海州莒州驿道',
    routeDescription:
      '自杭州循江南运河北上，经崇德、秀州、吴江、苏州、无锡、常州、奔牛、润州渡江，过扬州、高邮、宝应、楚州，循淮海盐漕驿道经涟水军、海州、日照、莒州北上抵密州（诸城）。',
    postalNodeIds: [
      'hangzhou',
      'chongde',
      'xiuzhou',
      'wujiang',
      'suzhou_js',
      'wuxi',
      'changzhou',
      'benniu',
      'runzhou',
      'yangzhou',
      'gaoyou',
      'baoying',
      'chuzhou',
      'lianshui',
      'haizhou',
      'rizhao',
      'juzhou',
      'mizhou',
    ],
    interiorOffset: [-1.8, 0],
    textPathD: 'M 696 426 C 728 485, 756 545, 798 690',
    textOffset: '10%',
  },
  {
    id: 'arc-7-xuzhou',
    toStopIndex: 7,
    period: 'pre-utai',
    label: '1077年，循京东沂沭驿道经莒州、沂州、邳州知徐州',
    corridorName: '京东沂沭驿道 · 泗水北道',
    routeDescription:
      '自密州西南行，循沂山山脉东麓京东官驿道经莒州、沂州（临沂）、邳州抵京东西路重镇徐州（彭城）。',
    postalNodeIds: ['mizhou', 'juzhou', 'yizhou', 'pizhou', 'xuzhou'],
    interiorOffset: [0, 0],
    textPathD: 'M 688 506 C 676 476, 680 452, 696 426',
    textOffset: '6%',
  },
  {
    id: 'arc-8-huzhou',
    toStopIndex: 8,
    period: 'pre-utai',
    label: '1079年，顺泗水入淮、经扬州常州宜兴水道调任湖州',
    corridorName: '泗水漕道 · 淮扬运河 · 宜兴太湖西岸水道',
    routeDescription:
      '自徐州顺泗水漕路南下经宿迁至泗州入淮，经淮阴、楚州、宝应、高邮、扬州，于润州渡长江至奔牛、常州，转宜兴荆溪与太湖西岸苕溪水道抵湖州。',
    postalNodeIds: [
      'xuzhou',
      'suqian',
      'sizhou',
      'huaiyin',
      'chuzhou',
      'baoying',
      'gaoyou',
      'yangzhou',
      'runzhou',
      'benniu',
      'changzhou',
      'yixing',
      'huzhou',
    ],
    interiorOffset: [-1.5, 1.5],
    textPathD: 'M 688 506 C 728 556, 766 598, 782 654',
    textOffset: '12%',
  },
  {
    id: 'arc-9-huangzhou',
    toStopIndex: 9,
    period: 'huangzhou-yuanyou',
    label: '1079年汴河押解回京 · 1080年循京西陈蔡麻城驿道贬黄州',
    corridorName: '江南汴河押解漕路 · 京西陈蔡麻城贬谪驿道',
    routeDescription:
      '1079年秋自湖州被捕，经宜兴、常州、润州、扬州、高邮、楚州、泗州、灵璧、宿州、应天府、陈留押解入东京御史台狱；1080年春出狱自汴京南下，走京西陆路官驿经陈州、蔡州、光州，翻大别山木陵关过麻城岐亭抵黄州。',
    postalNodeIds: [
      'huzhou',
      'yixing',
      'changzhou',
      'benniu',
      'runzhou',
      'yangzhou',
      'gaoyou',
      'baoying',
      'chuzhou',
      'huaiyin',
      'sizhou',
      'lingbi',
      'suzhou_ah',
      'yingtianfu',
      'chenliu',
      'kaifeng',
      'chenzhou',
      'caizhou',
      'guangzhou_hn',
      'mulingguan',
      'qiting',
      'huangzhou',
    ],
    interiorOffset: [-2.2, 2],
    textPathD: 'M 592 490 C 596 555, 598 615, 626 666',
    textOffset: '10%',
  },
  {
    id: 'arc-10-lushan-changzhou',
    toStopIndex: 10,
    period: 'huangzhou-yuanyou',
    label: '1084年，量移汝州 · 顺江过庐山金陵、经淮泗赴汝州后返扬州乞常州居住',
    corridorName: '长江黄金水道 · 淮泗京西汝州驿道 · 汴河山阳渎',
    routeDescription:
      '元丰七年奉诏量移汝州团练副使，自黄州顺长江东下，经蕲州、江州游庐山、访湖口石钟山，再顺大江经望江、池州、铜陵、太平州至江宁府（会王安石）、真州，北上经泗州、寿州、颍州、亳州、陈州、许州赴汝州，后循汴河与山阳渎经开封、应天府、宿州、泗州、楚州、高邮、扬州、润州、常州，于扬州上表乞常州居住。',
    postalNodeIds: [
      'huangzhou',
      'qizhou_hb',
      'lushan',
      'hukou',
      'wangjiang',
      'chizhou',
      'tongling',
      'taipingzhou',
      'jiangning',
      'zhenzhou',
      'sizhou',
      'shouzhou',
      'yingzhou_ah',
      'bozhou',
      'chenzhou',
      'xuzhou_hn',
      'ruzhou',
      'xuzhou_hn',
      'kaifeng',
      'chenliu',
      'yingtianfu',
      'suzhou_ah',
      'lingbi',
      'sizhou',
      'huaiyin',
      'chuzhou',
      'baoying',
      'gaoyou',
      'yangzhou',
      'runzhou',
      'benniu',
      'changzhou',
      'benniu',
      'runzhou',
      'yangzhou',
    ],
    interiorOffset: [0, 0],
    textPathD: 'M 626 666 C 668 696, 718 652, 762 580',
    textOffset: '6%',
  },
  {
    id: 'arc-11-dengzhou',
    toStopIndex: 11,
    period: 'huangzhou-yuanyou',
    label: '1085年，循山阳渎与海州、密州、胶莱驿道知登州',
    corridorName: '山阳渎运河 · 京东海州密州胶莱驿道',
    routeDescription:
      '元丰八年自扬州北上，循山阳渎过宝应、高邮、楚州，走京东海州驿道经涟水军、海州、日照、莒州、密州，穿胶莱谷地经胶州、莱州、黄县抵登州（蓬莱）。',
    postalNodeIds: [
      'yangzhou',
      'gaoyou',
      'baoying',
      'chuzhou',
      'lianshui',
      'haizhou',
      'rizhao',
      'juzhou',
      'mizhou',
      'jiaozhou',
      'laizhou',
      'huangxian',
      'dengzhou',
    ],
    interiorOffset: [1.8, 0],
    textPathD: 'M 762 580 C 742 502, 698 415, 742 348',
    textOffset: '14%',
  },
  {
    id: 'arc-12-yuanyou-kaifeng',
    toStopIndex: 12,
    period: 'huangzhou-yuanyou',
    label: '1085年，循京东青齐大驿道经莱州、青州、齐州召还汴京',
    corridorName: '京东东路青齐大驿道 · 京畿驿路',
    routeDescription:
      '到任登州五日即奉诏召还，循京东大驿道西行，经黄县、莱州、潍州、青州（益都）、淄州、齐州（济南）、郓州（东平）、曹州直返东京开封府任翰林学士。',
    postalNodeIds: [
      'dengzhou',
      'huangxian',
      'laizhou',
      'weizhou',
      'qingzhou',
      'zizhou',
      'qizhou',
      'yunzhou',
      'caozhou',
      'kaifeng',
    ],
    interiorOffset: [0, 0],
    textPathD: 'M 592 490 C 614 422, 668 396, 742 348',
    textOffset: '12%',
  },
  {
    id: 'arc-13-hangzhou2',
    toStopIndex: 13,
    period: 'huangzhou-yuanyou',
    label: '1089年，复循汴河通济渠与江南运河出知杭州',
    corridorName: '汴河通济渠 · 淮扬运河 · 江南运河水道',
    routeDescription:
      '元祐四年以龙图阁学士再度出知杭州，由汴河舟行经陈留、应天府、宿州、灵璧、泗州、淮阴、楚州、宝应、高邮、扬州、润州、奔牛、常州、无锡、苏州、吴江、秀州、崇德抵杭州。',
    postalNodeIds: [
      'kaifeng',
      'chenliu',
      'yingtianfu',
      'suzhou_ah',
      'lingbi',
      'sizhou',
      'huaiyin',
      'chuzhou',
      'baoying',
      'gaoyou',
      'yangzhou',
      'runzhou',
      'benniu',
      'changzhou',
      'wuxi',
      'suzhou_js',
      'wujiang',
      'xiuzhou',
      'chongde',
      'hangzhou',
    ],
    interiorOffset: [2.2, -1.8],
    textPathD: 'M 592 490 C 680 515, 765 555, 798 690',
    textOffset: '18%',
  },
  {
    id: 'arc-14-yingzhou-yangzhou',
    toStopIndex: 14,
    period: 'huangzhou-yuanyou',
    label: '1091年循运河宿亳道知颍州 · 1092年顺淮水移知扬州',
    corridorName: '江南运河 · 宿亳颍水漕道 · 长淮水道',
    routeDescription:
      '自杭州循江南运河北上过苏州、常州、润州、扬州、高邮、楚州、泗州、宿州、亳州知颍州；元祐七年春顺颍水入淮河，经寿州、泗州、淮阴、楚州、高邮移知扬州。',
    postalNodeIds: [
      'hangzhou',
      'chongde',
      'xiuzhou',
      'wujiang',
      'suzhou_js',
      'wuxi',
      'changzhou',
      'benniu',
      'runzhou',
      'yangzhou',
      'gaoyou',
      'baoying',
      'chuzhou',
      'huaiyin',
      'sizhou',
      'lingbi',
      'suzhou_ah',
      'bozhou',
      'yingzhou_ah',
      'shouzhou',
      'sizhou',
      'huaiyin',
      'chuzhou',
      'baoying',
      'gaoyou',
      'yangzhou',
    ],
    interiorOffset: [-1.5, 1.8],
    textPathD: 'M 628 558 C 672 568, 720 564, 762 580',
    textOffset: '6%',
  },
  {
    id: 'arc-15-dingzhou',
    toStopIndex: 15,
    period: 'south-exile',
    label: '1092年顺汴河召还 · 1093年循河北太行东麓官驿道知定州',
    corridorName: '汴河返京漕路 · 河北西路太行东麓官驿道',
    routeDescription:
      '1092年自扬州沿山阳渎、泗州、宿州、应天府、汴河召还汴京任兵部尚书；1093年秋出知定州，自开封至滑州白马津渡黄河，循太行山东麓河北官驿道经汤阴、相州、磁州、邢州、临城、真定府、新乐抵定州。',
    postalNodeIds: [
      'yangzhou',
      'gaoyou',
      'baoying',
      'chuzhou',
      'huaiyin',
      'sizhou',
      'lingbi',
      'suzhou_ah',
      'yingtianfu',
      'chenliu',
      'kaifeng',
      'huazhou_hb',
      'tangyin',
      'xiangzhou_hb',
      'cizhou',
      'xingzhou',
      'lincheng',
      'zhending',
      'xinle',
      'dingzhou',
    ],
    interiorOffset: [0, 0],
    textPathD: 'M 612 306 C 598 365, 594 428, 592 490',
    textOffset: '12%',
  },
  {
    id: 'arc-16-huizhou',
    toStopIndex: 16,
    period: 'south-exile',
    label: '1094年，自定州过汝州、金陵、庐山、溯赣水翻梅关贬惠州',
    corridorName: '河北驿道 · 淮泗长江漕路 · 赣水十八滩 · 梅关古道 · 北江东江',
    routeDescription:
      '绍圣元年自定州南贬，循河北驿道过真定、邢州、相州、滑州渡河，绕开封城外经许州至汝州；复经陈州、亳州、宿州、泗州渡淮至真州、江宁府，溯长江经太平州、池州、湖口、江州入鄱阳湖，自洪州溯赣水过丰城、樟树、吉州、泰和、万安惶恐滩、虔州、南安军，翻大庾岭梅关入粤，顺北江经南雄、韶州、浈阳峡、英州、清远峡至广州，转东江经博罗抵惠州。',
    postalNodeIds: [
      'dingzhou',
      'xinle',
      'zhending',
      'lincheng',
      'xingzhou',
      'cizhou',
      'xiangzhou_hb',
      'tangyin',
      'huazhou_hb',
      'kaifeng',
      'xuzhou_hn',
      'ruzhou',
      'xuzhou_hn',
      'chenzhou',
      'bozhou',
      'suzhou_ah',
      'lingbi',
      'sizhou',
      'zhenzhou',
      'jiangning',
      'taipingzhou',
      'tongling',
      'chizhou',
      'wangjiang',
      'hukou',
      'lushan',
      'nankang',
      'hongzhou',
      'fengcheng',
      'zhangshu',
      'jizhou',
      'taihe',
      'huangkongtan',
      'qianzhou',
      'nananjun',
      'meiguan',
      'nanxiong',
      'shaozhou',
      'zhenyangxia',
      'yingzhou_gd',
      'qingyuanxia',
      'guangzhou',
      'boluo',
      'huizhou',
    ],
    interiorOffset: [-2, 0],
    textPathD: 'M 654 718 C 632 785, 608 855, 592 922',
    textOffset: '8%',
  },
  {
    id: 'arc-17-danzhou',
    toStopIndex: 17,
    period: 'south-exile',
    label: '1097年，顺东江溯西江过梧州鬼门关、经廉州徐闻渡海贬儋州',
    corridorName: '东江西江水道 · 北流鬼门关驿道 · 雷州徐闻 · 琼州海峡',
    routeDescription:
      '绍圣四年自惠州经博罗顺东江至广州，过三水溯西江经端州、康州、梧州至藤州（与苏辙同行），转容州穿北流鬼门关经郁林州、博白顺南流江抵廉州（合浦），循雷州半岛官驿经遂溪、雷州至徐闻递角场古渡，横渡琼州海峡抵琼州（海口），西行经澄迈、临高抵儋州（昌化军）。',
    postalNodeIds: [
      'huizhou',
      'boluo',
      'guangzhou',
      'sanshui',
      'duanzhou',
      'kangzhou',
      'wuzhou',
      'tengzhou',
      'rongzhou_gx',
      'guimenguan',
      'yulinzhou',
      'bobai',
      'lianzhou',
      'suixi',
      'leizhou',
      'xuwen',
      'qiongzhou',
      'chengmai',
      'lingao',
      'danzhou',
    ],
    interiorOffset: [0, 0],
    textPathD: 'M 472 1142 C 462 1045, 512 968, 656 972',
    textOffset: '14%',
  },
  {
    id: 'arc-18-beigui',
    toStopIndex: 18,
    period: 'south-exile',
    label: '1100年，夜渡琼州海峡经廉州、鬼门关、梧州、广州北归英州',
    corridorName: '琼州海峡夜渡 · 廉州鬼门关驿道 · 西江北江水路',
    routeDescription:
      '元符三年五月奉诏北归，自儋州经临高、澄迈至琼州，六月二十日夜渡琼州海峡抵雷州徐闻；经雷州、遂溪、廉州（合浦）、博白、郁林州、北流鬼门关、容州至藤州、梧州，顺西江东下过康州、端州、三水至广州，再溯北江经清远峡抵英州。',
    postalNodeIds: [
      'danzhou',
      'lingao',
      'chengmai',
      'qiongzhou',
      'xuwen',
      'leizhou',
      'suixi',
      'lianzhou',
      'bobai',
      'yulinzhou',
      'guimenguan',
      'rongzhou_gx',
      'tengzhou',
      'wuzhou',
      'kangzhou',
      'duanzhou',
      'sanshui',
      'guangzhou',
      'qingyuanxia',
      'yingzhou_gd',
    ],
    interiorOffset: [-2.2, -2],
    textPathD: 'M 454 1026 C 488 972, 540 956, 592 922',
    textOffset: '8%',
  },
  {
    id: 'arc-19-changzhou',
    toStopIndex: 19,
    period: 'south-exile',
    label: '1101年，度大庾岭梅关顺赣水入长江、过金陵金山卒于常州',
    corridorName: '大庾岭梅关古道 · 赣水鄱阳水道 · 扬子江 · 江南运河',
    routeDescription:
      '自英州北上经浈阳峡、韶州、南雄州翻越大庾岭梅关至南安军、虔州（赣州）；建中靖国元年春顺赣水北下过万安惶恐滩、泰和、吉州、樟树、丰城、洪州（南昌）、南康军，出鄱阳湖口入长江，顺流东下经望江、池州、铜陵、太平州、江宁府、真州、润州金山寺，过奔牛堰转江南运河终老于常州。',
    postalNodeIds: [
      'yingzhou_gd',
      'zhenyangxia',
      'shaozhou',
      'nanxiong',
      'meiguan',
      'nananjun',
      'qianzhou',
      'huangkongtan',
      'taihe',
      'jizhou',
      'zhangshu',
      'fengcheng',
      'hongzhou',
      'nankang',
      'hukou',
      'wangjiang',
      'chizhou',
      'tongling',
      'taipingzhou',
      'jiangning',
      'zhenzhou',
      'runzhou',
      'benniu',
      'changzhou',
    ],
    interiorOffset: [2.2, 1.2],
    textPathD: 'M 616 852 C 655 745, 706 655, 780 614',
    textOffset: '12%',
  },
];

/**
 * Authentic Northern Song post-road & waterway trajectory arcs (19 legs),
 * traced directly through the `NORTHERN_SONG_POSTAL_NODES` coordinate network.
 */
export const CURVED_TRAJECTORY_ARCS: CurvedTrajectoryArc[] =
  POSTAL_LEG_DEFINITIONS.map((def) => {
    const traced = tracePostalNetworkRoute(
      def.postalNodeIds,
      def.interiorOffset || [0, 0]
    );
    return {
      id: def.id,
      toStopIndex: def.toStopIndex,
      period: def.period,
      label: def.label,
      corridorName: def.corridorName,
      routeDescription: def.routeDescription,
      postalNodeIds: def.postalNodeIds,
      waypoints: traced.waypoints,
      waypointNames: traced.waypointNames,
      d: traced.d,
      textPathD: def.textPathD,
      textOffset: def.textOffset,
    };
  });

/**
 * Resolves the nearest intermediate historical post-station / pass / waterway port name
 * along the active leg for real-time display while the traveler marker is in transit.
 */
export function getActiveWaypointNameOnLeg(
  toStopIndex: number,
  legProgress: number
): string | null {
  const arc = CURVED_TRAJECTORY_ARCS.find((a) => a.toStopIndex === toStopIndex);
  if (!arc || arc.waypointNames.length <= 2) return null;
  if (legProgress <= 0.04 || legProgress >= 0.96) return null;

  const segDists: number[] = [0];
  let total = 0;
  for (let i = 1; i < arc.waypoints.length; i++) {
    const dx = arc.waypoints[i][0] - arc.waypoints[i - 1][0];
    const dy = arc.waypoints[i][1] - arc.waypoints[i - 1][1];
    total += Math.hypot(dx, dy);
    segDists.push(total);
  }
  if (total <= 0) return null;

  const target = legProgress * total;
  let bestIdx = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < arc.waypoints.length - 1; i++) {
    const diff = Math.abs(segDists[i] - target);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return arc.waypointNames[bestIdx] ?? null;
}

export type CityRouteRole = '抵达此地' | '由此出发' | '途经此地' | '起点故里';

export interface CityAssociatedRoute {
  stopIndex: number;
  role: CityRouteRole;
  label: string;
  corridorName: string;
  period: ThreePeriodCategory;
}

const CITY_ID_TO_POSTAL_NODE_KEY: Record<string, string> = {
  'yingzhou-ah': 'yingzhou_ah',
  'yingzhou-gd': 'yingzhou_gd',
};

/**
 * Returns all trajectory stops/legs associated with a given city hub on the relief map,
 * classified by role ('抵达此地', '由此出发', '途经此地', '起点故里') and ordered with
 * the city's primaryStopIndex first, followed by direct arrival/departure legs and mid-route transit legs.
 */
export function getCityAssociatedRoutes(
  cityId: string
): CityAssociatedRoute[] {
  const city = RELIEF_MAP_CITIES.find((c) => c.id === cityId);
  if (!city) return [];

  const postalKey = CITY_ID_TO_POSTAL_NODE_KEY[cityId] || cityId;
  const routes: CityAssociatedRoute[] = [];

  if (cityId === 'meizhou') {
    routes.push({
      stopIndex: 0,
      role: '起点故里',
      label: '1037–1055年，眉州眉山故里出生与蜀中求学',
      corridorName: '成都府路 · 眉州青衣江岷江故里',
      period: 'pre-utai',
    });
  } else if (cityId === 'chengdu') {
    routes.push({
      stopIndex: 0,
      role: '起点故里',
      label: '1037–1055年，蜀中眉州故里与青年游学成都府',
      corridorName: '成都府路 · 蜀中求学',
      period: 'pre-utai',
    });
  }

  for (const arc of CURVED_TRAJECTORY_ARCS) {
    const firstNode = arc.postalNodeIds[0];
    const lastNode = arc.postalNodeIds[arc.postalNodeIds.length - 1];
    const interiorNodes = arc.postalNodeIds.slice(1, -1);

    if (
      lastNode === postalKey ||
      STOP_TARGET_CITY_ID[arc.toStopIndex] === cityId
    ) {
      routes.push({
        stopIndex: arc.toStopIndex,
        role: '抵达此地',
        label: arc.label,
        corridorName: arc.corridorName,
        period: arc.period,
      });
    } else if (
      firstNode === postalKey ||
      STOP_TARGET_CITY_ID[arc.toStopIndex - 1] === cityId
    ) {
      routes.push({
        stopIndex: arc.toStopIndex,
        role: '由此出发',
        label: arc.label,
        corridorName: arc.corridorName,
        period: arc.period,
      });
    } else if (interiorNodes.includes(postalKey)) {
      routes.push({
        stopIndex: arc.toStopIndex,
        role: '途经此地',
        label: arc.label,
        corridorName: arc.corridorName,
        period: arc.period,
      });
    }
  }

  const rolePriority: Record<CityRouteRole, number> = {
    抵达此地: 1,
    由此出发: 1,
    起点故里: 1,
    途经此地: 2,
  };

  routes.sort((a, b) => {
    const aIsPrimary = a.stopIndex === city.primaryStopIndex ? 0 : 1;
    const bIsPrimary = b.stopIndex === city.primaryStopIndex ? 0 : 1;
    if (aIsPrimary !== bIsPrimary) return aIsPrimary - bIsPrimary;

    const aPrio = rolePriority[a.role];
    const bPrio = rolePriority[b.role];
    if (aPrio !== bPrio) return aPrio - bPrio;

    return a.stopIndex - b.stopIndex;
  });

  return routes;
}

/**
 * Computes the next stopIndex to play when the user clicks a city hub on the map (Scheme B: cycle on repeated click).
 */
export function getNextStopIndexForCityClick(
  cityId: string,
  currentStopIndex: number,
  currentFocusedCityId: string | null
): number {
  const routes = getCityAssociatedRoutes(cityId);
  if (routes.length === 0) return 0;

  if (currentFocusedCityId === cityId) {
    const idx = routes.findIndex((r) => r.stopIndex === currentStopIndex);
    if (idx >= 0) {
      return routes[(idx + 1) % routes.length].stopIndex;
    }
    return routes[0].stopIndex;
  }

  // First click on this city: if already at its first route and another route exists, advance to the second route
  if (currentStopIndex === routes[0].stopIndex && routes.length > 1) {
    return routes[1].stopIndex;
  }
  return routes[0].stopIndex;
}

