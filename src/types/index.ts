export interface FunctionCardItem {
  label: string;
  engineerOnly?: boolean;
}

export interface FunctionCardData {
  icon: string;
  title: string;
  items: FunctionCardItem[];
  hasMore?: boolean;
}

export interface TabContent {
  type: 'cards' | 'solution' | 'announce';
  cards?: FunctionCardData[];
  filterData?: SolutionFilterData;
  announceData?: AnnounceData;
}

export interface SolutionFilterData {
  solutions: string[];
  scenes: string[];
  version: string;
}

export interface AnnounceData {
  title: string;
  lines: string[];
}

export interface DeviceData {
  id: string;
  model: string;
  version: string;
  name: string;
  ip: string;
  serialNumber: string;
  username: string;
  port: number;
}

export type TabKey = 'storage' | 'storage-server' | 'virtualization' | 'solution' | 'server';

export interface FilterGroup {
  label: string;
  options: string[];
}
