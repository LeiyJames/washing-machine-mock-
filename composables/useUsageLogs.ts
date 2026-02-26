import { ref } from 'vue';
import type { UsageLog } from '~/types/usage-log';
import { getLocalItem, setLocalItem } from '~/utils/storage';

const LOGS_KEY = 'washing-usage-logs';

const logs = ref<UsageLog[]>(getLocalItem<UsageLog[]>(LOGS_KEY, []));

function persist() {
  setLocalItem(LOGS_KEY, logs.value);
}

export function useUsageLogs() {
  const startUsage = (machineId: string): string => {
    const startedAt = new Date().toISOString();
    const tempLog: UsageLog = {
      id: `u-${Date.now()}`,
      machineId,
      startedAt,
      endedAt: startedAt,
      durationMinutes: 0
    };
    logs.value.push(tempLog);
    persist();
    return tempLog.id;
  };

  const endUsage = (logId: string) => {
    const idx = logs.value.findIndex((l) => l.id === logId);
    if (idx === -1) return;
    const endedAt = new Date().toISOString();
    const started = new Date(logs.value[idx].startedAt).getTime();
    const ended = new Date(endedAt).getTime();
    const durationMinutes = Math.max(1, Math.round((ended - started) / 60000));
    logs.value[idx] = {
      ...logs.value[idx],
      endedAt,
      durationMinutes
    };
    persist();
  };

  const forMachine = (machineId: string) =>
    logs.value.filter((l) => l.machineId === machineId).sort((a, b) => (a.startedAt < b.startedAt ? 1 : -1));

  return {
    logs,
    startUsage,
    endUsage,
    forMachine
  };
}
