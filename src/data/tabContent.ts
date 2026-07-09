import type { FunctionCardData, SolutionFilterData, AnnounceData, TabContent, TabKey } from '../types';

export const storageCards: FunctionCardData[] = [
  {
    icon: '⬡', title: '开局交付', hasMore: true,
    items: [
      { label: '开局质检' },
      { label: '分布式存储开局交付' },
      { label: '闪存存储开局交付', engineerOnly: true },
      { label: '数据保护开局部署', engineerOnly: true },
    ]
  },
  {
    icon: '🖥', title: '例行维护', hasMore: true,
    items: [
      { label: '健康检查' },
      { label: 'SNS交换机巡检' },
      { label: 'DPA巡检' },
      { label: 'DME巡检' },
    ]
  },
  {
    icon: '🛡', title: '故障处理', hasMore: true,
    items: [
      { label: '存储信息收集' },
      { label: '故障辅助诊断' },
      { label: '历史性能监控' },
      { label: '主机信息收集' },
    ]
  },
  {
    icon: '⬆', title: '升级/补丁', hasMore: true,
    items: [
      { label: '升级前工勘' },
      { label: '设备升级', engineerOnly: true },
      { label: '补丁评估' },
      { label: '热补丁安装' },
    ]
  },
  {
    icon: '📦', title: '扩容', hasMore: true,
    items: [
      { label: '扩容评估' },
      { label: '分布式扩容' },
      { label: '扩容控制器', engineerOnly: true },
      { label: '扩容硬盘、硬盘框和硬盘柜', engineerOnly: true },
    ]
  },
  {
    icon: '⚛', title: '迁移', hasMore: true,
    items: [
      { label: '迁移前工勘', engineerOnly: true },
      { label: 'NAS迁移', engineerOnly: true },
      { label: 'NAS存储层迁移工具', engineerOnly: true },
      { label: 'SAN迁移', engineerOnly: true },
    ]
  },
  {
    icon: '⚙', title: '部件更换', hasMore: false,
    items: [
      { label: '备件更换评估', engineerOnly: true },
      { label: '备件更换', engineerOnly: true },
      { label: '分布式存储备件更换' },
    ]
  },
  {
    icon: '🚀', title: '新特性体验', hasMore: false,
    items: [
      { label: '【重要】巡检报告将迁移至线上...' },
      { label: 'DME IQ （7*24h告警自动建单）' },
    ]
  },
];

export const storageServerCards: FunctionCardData[] = [
  {
    icon: '⬡', title: '开局交付',
    items: [{ label: '开局质检' }]
  },
  {
    icon: '🖥', title: '例行维护',
    items: [{ label: '健康检查' }]
  },
  {
    icon: '🛡', title: '故障处理',
    items: [
      { label: '带外信息收集（iBMC）' },
      { label: '带内信息收集（OS）' },
      { label: '一键上电' },
    ]
  },
  {
    icon: '⬆', title: '升级/补丁',
    items: [
      { label: '带外固件升级（iBMC）', engineerOnly: true },
      { label: '带内固件/驱动升级（OS）', engineerOnly: true },
    ]
  },
];

export const virtualizationCards: FunctionCardData[] = [
  {
    icon: '⬡', title: '开局交付',
    items: [{ label: '数据中心虚拟化解决方案部署' }]
  },
  {
    icon: '🖥', title: '例行维护',
    items: [{ label: 'DCS巡检' }]
  },
  {
    icon: '⬆', title: '升级/补丁',
    items: [{ label: '数据中心虚拟化解决方案升级' }]
  },
];

export const solutionFilterData: SolutionFilterData = {
  solutions: ['分布式存储', '统一灾备', 'FusionCube', '闪存存储', '智算场景', 'DCS'],
  scenes: ['教育科研HPC', '基因测序', '数字化病理', 'PACS影像', '金融数据分析', '工业质检', 'AI语料库', '存力中心'],
  version: '1.1.0',
};

export const solutionCards: FunctionCardData[] = [
  {
    icon: '⬡', title: '开局交付',
    items: [{ label: '分布式存储解决方案 教育科研H...' }]
  },
  {
    icon: '🖥', title: '例行维护',
    items: [
      { label: 'OceanStor Pacific 巡检 1.1.0' },
      { label: 'DME巡检 1.1.0' },
    ]
  },
];

export const serverAnnounce: AnnounceData = {
  title: '公告：因业务发展需求，计算工具从存储工具箱SmartKit中拆分独立发展，主要变化点如下：',
  lines: [
    '1、计算工具主要迁移至Computing Toolkit工具演进，Support链接： <a href="#">政企下载Link</a> | <a href="#">运营商下载Link</a>',
    '2、其中E9000/E9000H型号设备的操作，请使用SmartKit Computing工具(独立于存储的SmartKit)，Support链接： <a href="#">政企下载Link</a> | <a href="#">运营商下载Link</a>',
  ],
};

export const tabContentMap: Record<TabKey, TabContent> = {
  storage: { type: 'cards', cards: storageCards },
  'storage-server': { type: 'cards', cards: storageServerCards },
  virtualization: { type: 'cards', cards: virtualizationCards },
  solution: { type: 'solution', cards: solutionCards, filterData: solutionFilterData },
  server: { type: 'announce', announceData: serverAnnounce },
};

export const tabLabels: Record<TabKey, string> = {
  storage: '存储',
  'storage-server': '存储服务器',
  virtualization: '虚拟化',
  solution: '解决方案',
  server: '服务器',
};
