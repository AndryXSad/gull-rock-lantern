// Fixed numbers for The Last Light of Gull Rock: the canvas size, the ground line Mira
// walks on, the walk speed, and where every hotspot sits in the painted scene.
export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 800;
export const SCENE_HEIGHT = 640;
export const GROUND_Y = 606;
export const WALK_MIN_X = 70;
export const WALK_MAX_X = 1210;
export const WALK_SPEED = 150;
export const DIALOGUE_Y = 648;
export const DIALOGUE_HEIGHT = 82;
export const INVENTORY_Y = 738;
export const INVENTORY_HEIGHT = 56;

// Hotspot circles in scene coordinates: id, label, centre, radius, and the verb the
// cursor shows. The painter draws each one as a real object in the scene.
export const HOTSPOTS = [
  { id: 'lantern', label: 'Brass Lantern', verb: 'Look at', x: 486, y: 470, r: 46 },
  { id: 'radio', label: 'Old Radio', verb: 'Listen to', x: 238, y: 428, r: 40 },
  { id: 'cellar', label: 'Cellar Door', verb: 'Open', x: 348, y: 548, r: 44 },
  { id: 'cat', label: 'Barnaby the Cat', verb: 'Talk to', x: 636, y: 576, r: 42 },
  { id: 'lighthouse', label: 'Lighthouse Door', verb: 'Open', x: 1082, y: 556, r: 52 },
];

// Where Mira stands at the start, and the three painted layers of the dusk sky.
export const MIRA_START_X = 820;
export const SKY_TOP = '#1b2340';
export const SKY_MID = '#4a3560';
export const SKY_HORIZON = '#e08a4e';
