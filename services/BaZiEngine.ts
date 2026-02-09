
import { GANZHI, DAY_MASTER_DESTINY } from '../constants';
import { BaZiResult } from '../types';

export class BaZiEngine {
  /**
   * Calculates the Day Pillar (日柱) based on a Gregorian date.
   * Epoch: 1900-01-31 (甲辰, index 0 in our GANZHI table)
   */
  static getDayPillar(birthdate: string): BaZiResult {
    const inputDate = new Date(birthdate);
    inputDate.setHours(0, 0, 0, 0);
    
    const epochDate = new Date('1900-01-31');
    epochDate.setHours(0, 0, 0, 0);

    // Calculate difference in days
    const diffMs = inputDate.getTime() - epochDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    let offset = diffDays % 60;
    if (offset < 0) offset += 60;

    const dayPillar = GANZHI[offset];
    const dayMaster = dayPillar.charAt(0);
    const destiny = DAY_MASTER_DESTINY[dayMaster];

    return {
      dayPillar,
      dayMaster,
      type: destiny.type,
      trait: destiny.trait,
      oracle: destiny.cyber_oracle
    };
  }
}
