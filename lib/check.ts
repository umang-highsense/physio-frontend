import type { MoveId } from "./moves";

export type Part = { id: string; topic: string; label: string; x: number; y: number; side: "left" | "right"; move: MoveId; flag: string; urgent?: boolean; tip: string };

/** Body areas for "Where does it hurt?". x and y sit on the 300 x 620 figure. */
export const parts: Part[] = [
  { id: "neck", topic: "back-neck", label: "Neck", x: 150, y: 112, side: "right", move: "neck",
    flag: "Weak or numb arms, trouble with balance, a fever, or pain after a fall",
    tip: "Raise your screen to eye level and look away from it every half hour." },
  { id: "shoulder", topic: "joint", label: "Shoulder", x: 96, y: 158, side: "left", move: "raise", urgent: true,
    flag: "Chest pain, breathlessness or sweating with it, or a shoulder that changed shape after a fall",
    tip: "Keep the arm moving gently inside the range that feels comfortable. Full rest tends to stiffen it." },
  { id: "back", topic: "back-neck", label: "Lower back", x: 150, y: 292, side: "right", move: "hinge",
    flag: "Numbness between the legs, trouble passing urine or stool, weak legs, a fever, or a bad fall",
    tip: "Short walks usually help more than lying in bed. Change position before it starts to ache." },
  { id: "knee", topic: "joint", label: "Knee", x: 121, y: 452, side: "left", move: "knee",
    flag: "You cannot put weight on it, it is locked, or it is hot, red and swollen",
    tip: "Avoid deep squats and sitting on the floor for now, but keep walking on level ground." },
  { id: "ankle", topic: "sports", label: "Ankle or foot", x: 181, y: 574, side: "right", move: "squat",
    flag: "You cannot take four steps on it, or one calf is swollen, warm and painful",
    tip: "Raise the foot when you rest, and start moving the ankle gently as soon as you can." },
];

export const strokePart: Part = { id: "stroke", topic: "neurological", label: "After a stroke", x: 0, y: 0, side: "left", move: "sitStand", urgent: true,
  flag: "New today: a drooping face, a weak arm, slurred speech, or a sudden severe headache",
  tip: "Short practice several times a day works better than one long session. Have someone beside you." };

export const durations = [
  { id: "days", label: "A few days", title: "This may settle with gentle movement", text: "Many new aches ease within a couple of weeks if you keep moving. If yours is not improving by then, or it stops you sleeping, come in." },
  { id: "weeks", label: "A few weeks", title: "This is a good time to get it checked", text: "Pain that lasts for weeks often has a cause that rest will not fix. Finding it early usually makes treatment simpler." },
  { id: "months", label: "More than 3 months", title: "Rest alone is unlikely to fix this", text: "After three months the body has usually changed how it moves to avoid the pain. A plan that rebuilds strength step by step is the usual way forward." },
] as const;
export const strokeText = { title: "Practice is what brings movement back", text: "Progress is often fastest in the first months, but people can keep improving long after that. The right practice depends on what you can do today, so the first step is an assessment." };
