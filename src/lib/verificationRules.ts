export interface MissionVerificationRules {
  missionId: string;
  missionTitle: string;
  requiredObjects: string[];
  requiredAction: string;
  minQuantity: number;
  prohibitedObjects: string[];
  minConfidence: number; // 0 to 1
  requiresGPS: boolean;
  requiresQR: boolean;
  explanationText: string;
}

export const missionRulesRegistry: Record<string, MissionVerificationRules> = {
  'm-1': {
    missionId: 'm-1',
    missionTitle: 'Plant 3 Trees',
    requiredObjects: ['tree', 'sapling', 'topsoil', 'planting area', 'foliage'],
    requiredAction: 'Planting three native tree saplings in ground soil',
    minQuantity: 3,
    prohibitedObjects: ['selfie', 'close-up face', 'indoor room', 'screenshot', 'document', 'single tree'],
    minConfidence: 0.85,
    requiresGPS: false,
    requiresQR: false,
    explanationText: 'Must show 3 newly planted saplings placed in moist topsoil with surrounding environmental context.'
  },
  'm-2': {
    missionId: 'm-2',
    missionTitle: 'Segregate E-Waste',
    requiredObjects: ['electronic waste', 'cables', 'circuit board', 'recycling bin'],
    requiredAction: 'Depositing e-waste at authorized collection container',
    minQuantity: 1,
    prohibitedObjects: ['selfie', 'portrait', 'unrelated trash'],
    minConfidence: 0.85,
    requiresGPS: true,
    requiresQR: false,
    explanationText: 'Must show electronic waste being placed into an official recycling bin with GPS verification.'
  },
  'm-3': {
    missionId: 'm-3',
    missionTitle: 'Zero Plastic Campus Walk',
    requiredObjects: ['reusable bottle', 'canvas tote bag', 'stainless steel container'],
    requiredAction: 'Using zero-plastic reusable alternatives on campus',
    minQuantity: 1,
    prohibitedObjects: ['single-use plastic bottle', 'selfie', 'indoor face portrait'],
    minConfidence: 0.85,
    requiresGPS: false,
    requiresQR: false,
    explanationText: 'Must show stainless steel/glass reusable bottle or tote bag in campus context.'
  },
  'm-4': {
    missionId: 'm-4',
    missionTitle: 'Solar Energy Audit',
    requiredObjects: ['solar panel', 'power meter', 'inverter display'],
    requiredAction: 'Auditing solar power generation or peak grid load cutback',
    minQuantity: 1,
    prohibitedObjects: ['selfie', 'blank screen', 'portrait'],
    minConfidence: 0.85,
    requiresGPS: false,
    requiresQR: false,
    explanationText: 'Must show active solar inverter display or rooftop photovoltaic panel.'
  }
};
