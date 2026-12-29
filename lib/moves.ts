/**
 * A pose is a set of absolute segment angles in degrees.
 * Planted leg, torso and head: 0 = straight up, positive = leaning forward.
 * Free leg and arms: 0 = hanging down, positive = swinging forward.
 */
export type Pose = {
  shin: number; thigh: number; torso: number; head: number;
  thighF: number; shinF: number;
  upperA: number; foreA: number; upperB: number; foreB: number;
};
export type Joint = "knee" | "shoulder" | "hip" | "neck";
export type Move = {
  id: string; name: string; joint: Joint; measure: string;
  from: Pose; to: Pose; seconds: number; stool?: boolean; ankleX?: number;
};

const stand: Pose = { shin: 0, thigh: 0, torso: 0, head: 0, thighF: 0, shinF: 0, upperA: 4, foreA: 14, upperB: -4, foreB: 8 };
const sit: Pose = { ...stand, thigh: -88, thighF: 88, shinF: 0, upperA: 18, foreA: 62, upperB: 14, foreB: 58 };

export const moves = {
  raise: { id: "raise", name: "Arm raise", joint: "shoulder", measure: "Shoulder lift", seconds: 4.2,
    from: stand, to: { ...stand, upperA: 168, foreA: 174, upperB: 160, foreB: 168, torso: -2 } },
  knee: { id: "knee", name: "Leg straightening", joint: "knee", measure: "Knee bend", seconds: 3.8, stool: true, ankleX: 235,
    from: sit, to: { ...sit, shinF: 82 } },
  hinge: { id: "hinge", name: "Hip hinge", joint: "hip", measure: "Hip bend", seconds: 4.4, ankleX: 190,
    from: stand, to: { ...stand, shin: 4, thigh: -18, torso: 62, head: 52, thighF: 18, shinF: -4, upperA: 4, foreA: 8, upperB: 0, foreB: 4 } },
  neck: { id: "neck", name: "Slow neck nod", joint: "neck", measure: "Neck bend", seconds: 3.8, stool: true, ankleX: 235,
    from: { ...sit, head: -14 }, to: { ...sit, head: 42 } },
  sitStand: { id: "sitStand", name: "Sit to stand", joint: "knee", measure: "Knee bend", seconds: 4.6, stool: true, ankleX: 235,
    from: { ...sit, shin: 10, thigh: -86, thighF: 86, shinF: -10, torso: 24, head: 14, upperA: 62, foreA: 84, upperB: 58, foreB: 80 },
    to: { ...stand, upperA: 10, foreA: 24 } },
  squat: { id: "squat", name: "Supported squat", joint: "knee", measure: "Knee bend", seconds: 4, ankleX: 205,
    from: stand, to: { ...stand, shin: 24, thigh: -62, torso: 34, head: 18, thighF: 62, shinF: -24, upperA: 86, foreA: 88, upperB: 82, foreB: 86 } },
  march: { id: "march", name: "Marching on the spot", joint: "hip", measure: "Hip bend", seconds: 1.9,
    from: { ...stand, upperA: 34, foreA: 104, upperB: -36, foreB: 40 },
    to: { ...stand, torso: 3, thighF: 82, shinF: -4, upperA: -36, foreA: 40, upperB: 36, foreB: 108 } },
} satisfies Record<string, Move>;

export type MoveId = keyof typeof moves;
