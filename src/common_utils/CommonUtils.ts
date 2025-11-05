import { BadRequestException } from '@nestjs/common';

export const generateRandomNumber = () => {
  const min = 100000;
  const max = 999999;
  return (Math.floor(Math.random() * (max - min + 1)) + min).toString();
};

export const leadingNullString = (value: string | number, minSize: number) => {
  if (typeof value == 'number') {
    value = '' + value;
  }
  let outString = '';
  const counter = minSize - value.length;
  if (counter > 0) {
    for (let i = 0; i < counter; i++) {
      outString += '0';
    }
  }
  return outString + value;
};

export const isValidUUID = (id: string): boolean => {
  if (typeof id !== 'string' || id.trim().length === 0) {
    return false;
  }
  const uuidV4Regex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[4][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidV4Regex.test(id.trim());
};

export const isValidMongoId = (id: string): boolean => {
  if (typeof id !== 'string' || id.trim().length === 0) {
    return false;
  }
  const mongoIdRegex = /^[0-9a-fA-F]{24}$/;
  return mongoIdRegex.test(id.trim());
};

export function validateUUID(id: string) {
  if (!isValidUUID(id)) {
    throw new BadRequestException('Invalid UUID format');
  }
}

export const VEHICLES_PER_JOB = 400;

export const removeLeadingZeros = (result: any) => {
  while (result[0] === '0') {
    result = result.substring(1);
  }
  return result;
};

export const distance_km = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const getSlotLabel = (hour: number): string => {
  if (hour < 0 || hour > 23) {
    throw new Error(`Invalid hour: ${hour}. Must be between 0 and 23.`);
  }
  if (hour === 0) return '12AM';
  if (hour === 12) return '12PM';
  return hour < 12 ? `${hour}AM` : `${hour - 12}PM`;
};
