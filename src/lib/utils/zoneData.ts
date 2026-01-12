export interface ZoneInfo {
  lastFrost: string; // MM-DD format
  firstFrost: string; // MM-DD format
}

export const ZONE_DATA: Record<string, ZoneInfo> = {
  '1a': { lastFrost: '06-15', firstFrost: '08-15' },
  '1b': { lastFrost: '06-15', firstFrost: '08-31' },
  '2a': { lastFrost: '06-01', firstFrost: '09-01' },
  '2b': { lastFrost: '05-15', firstFrost: '09-15' },
  '3a': { lastFrost: '05-15', firstFrost: '09-15' },
  '3b': { lastFrost: '05-15', firstFrost: '09-30' },
  '4a': { lastFrost: '05-15', firstFrost: '10-01' },
  '4b': { lastFrost: '05-01', firstFrost: '10-15' },
  '5a': { lastFrost: '05-01', firstFrost: '10-15' },
  '5b': { lastFrost: '04-15', firstFrost: '10-15' },
  '6a': { lastFrost: '04-15', firstFrost: '10-15' },
  '6b': { lastFrost: '04-15', firstFrost: '10-30' },
  '7a': { lastFrost: '04-15', firstFrost: '11-01' },
  '7b': { lastFrost: '04-01', firstFrost: '11-15' },
  '8a': { lastFrost: '03-15', firstFrost: '11-15' },
  '8b': { lastFrost: '03-01', firstFrost: '11-30' },
  '9a': { lastFrost: '02-15', firstFrost: '12-15' },
  '9b': { lastFrost: '02-01', firstFrost: '12-31' },
  '10a': { lastFrost: '01-30', firstFrost: '12-31' },
  '10b': { lastFrost: '01-15', firstFrost: '12-31' },
  '11a': { lastFrost: '01-01', firstFrost: '12-31' },
  '11b': { lastFrost: '01-01', firstFrost: '12-31' },
  '12a': { lastFrost: '01-01', firstFrost: '12-31' },
  '12b': { lastFrost: '01-01', firstFrost: '12-31' },
  '13a': { lastFrost: '01-01', firstFrost: '12-31' },
  '13b': { lastFrost: '01-01', firstFrost: '12-31' },
};

export const ZONE_LIST = Object.keys(ZONE_DATA);

export function getLastFrostDate(zone: string, year?: number): Date {
  const targetYear = year || new Date().getFullYear();
  const zoneInfo = ZONE_DATA[zone];

  if (!zoneInfo) {
    throw new Error(`Invalid hardiness zone: ${zone}`);
  }

  // For year-round growing zones
  if (zoneInfo.lastFrost === '01-01' && zoneInfo.firstFrost === '12-31') {
    return new Date(targetYear, 0, 1);
  }

  const [month, day] = zoneInfo.lastFrost.split('-').map(Number);
  return new Date(targetYear, month - 1, day);
}

export function getFirstFrostDate(zone: string, year?: number): Date {
  const targetYear = year || new Date().getFullYear();
  const zoneInfo = ZONE_DATA[zone];

  if (!zoneInfo) {
    throw new Error(`Invalid hardiness zone: ${zone}`);
  }

  const [month, day] = zoneInfo.firstFrost.split('-').map(Number);
  return new Date(targetYear, month - 1, day);
}
