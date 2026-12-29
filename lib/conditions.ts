import type { StaticImageData } from "next/image";
import type { MoveId } from "./moves";
import { photos } from "./photos";

export type Condition = {
  id: string; name: string; short: string; feels: string; why: string; help: string[]; move: MoveId;
  photo: StaticImageData; alt: string;
};

/**
 * The condition whose link was just clicked. The next page reads it on its first
 * render, so the clicked photo can morph into the matching one there.
 */
export const opening = { id: "" };

export const conditions: Condition[] = [
  { id: "stroke", name: "Stroke rehabilitation", move: "sitStand",
    photo: photos.couple, alt: "An older couple walking together in a park",
    short: "Relearning to stand, walk and use the weaker side.",
    feels: "One side feels weak, heavy or stiff. Standing up, walking or holding a cup takes real effort.",
    why: "The muscles are still there, but the brain's route to them was interrupted. Repeating useful movements helps the brain build new routes.",
    help: ["Sit-to-stand and balance practice", "Walking practice with support", "Arm and hand tasks from daily life", "Showing family how to help safely"] },
  { id: "back", name: "Back pain and sciatica", move: "hinge",
    photo: photos.back, alt: "A therapist pressing along the lower back",
    short: "Bending, lifting and sitting without bracing for pain.",
    feels: "A dull ache after sitting, a sharp catch when you bend, or pain that travels down one leg.",
    why: "Irritated joints, discs or nerves make the back muscles tighten to protect you. The guarding itself then becomes stiff and sore.",
    help: ["Finding the positions that ease your pain", "Learning to bend from the hips", "Building back and core strength", "Changes to your chair, bed and lifting habits"] },
  { id: "knee", name: "Knee pain and arthritis", move: "knee",
    photo: photos.knee, alt: "A man holding his sore knee",
    short: "Stairs, floor sitting and long walks, made easier.",
    feels: "Stiff in the morning, sore on stairs, and hard to get up from the floor.",
    why: "When the thigh muscles are weak, the knee joint absorbs more of every step. Stronger muscles share that load.",
    help: ["Thigh and hip strengthening", "Hands-on work for a stiff joint", "Pacing for stairs and walking", "A weight plan if extra load is part of it"] },
  { id: "shoulder", name: "Frozen or stiff shoulder", move: "raise",
    photo: photos.shoulder, alt: "A woman stretching her shoulder across her body",
    short: "Reaching the top shelf and combing your hair again.",
    feels: "Your arm stops partway up. Dressing, combing hair or sleeping on that side hurts.",
    why: "The capsule around the joint has tightened, or the tendons are irritated. Resting it completely usually lets it stiffen more.",
    help: ["Gentle stretching within your limit", "Joint mobilisation by the therapist", "Strengthening as the range returns", "A short daily home routine"] },
  { id: "neck", name: "Neck pain and headaches", move: "neck",
    photo: photos.neck, alt: "A woman stretching her neck with her hands behind her head",
    short: "For long hours at a screen, a machine or on the phone.",
    feels: "Tight across the shoulders, sore turning your head, sometimes with a headache from the back of the skull.",
    why: "Holding the head forward for hours keeps the neck muscles working without a break.",
    help: ["Loosening tight neck and shoulder muscles", "Deep neck muscle training", "Desk, phone and pillow set-up", "Small movement breaks for workdays"] },
  { id: "recovery", name: "Sports injury and after surgery", move: "squat",
    photo: photos.laser, alt: "A therapist treating a knee on a couch",
    short: "From the first careful steps back to full strength.",
    feels: "Swollen, weak or hard to trust after a sprain, a fracture or an operation.",
    why: "Tissue heals in stages, and muscle fades quickly while you rest. The right load at each stage rebuilds both.",
    help: ["Following your surgeon's instructions", "Restoring movement, then strength", "Balance and control training", "Clear checks before you return to sport"] },
];
