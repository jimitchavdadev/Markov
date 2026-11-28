export type ActiveEngineType = "postgres" | "mongo";

export interface PipelineStageItem {
  stageNumber: string;
  badgeText: string;
  badgeClass: string;
  title: string;
  description: string;
  socketFd?: string;
  addrSrc?: string;
  saltId?: string;
  entropy?: string;
  algo?: string;
  latency?: string;
  sessionId?: string;
  crossDay?: string;
  footerNote: string;
  footerIcon: string;
  icon: string;
  colorClass: string;
}

export interface ComplianceCertItem {
  id: string;
  title: string;
  statusBadge: string;
  statusClass: string;
  icon: string;
  description: string;
  leftMeta: string;
  rightMeta: string;
}

export interface ConsentTierItem {
  name: string;
  percent: number;
  label: string;
  icon: string;
  colorClass: string;
  barClass: string;
}

export interface EventLogItem {
  time: string;
  tag: string;
  tagClass: string;
  message: string;
  codeSnippet?: string;
}
