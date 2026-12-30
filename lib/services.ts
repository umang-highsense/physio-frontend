import type { StaticImageData } from "next/image";
import { Activity, Bandage, Bone, Brain, Dumbbell, Flower2, HeartPulse, MoveVertical, PersonStanding, type LucideIcon } from "lucide-react";
import { photos } from "./photos";

export type Service = { id: string; name: string; short: string; text: string; benefits: string[]; icon: LucideIcon; photo: StaticImageData; alt: string; position?: string };

export const services: Service[] = [
  { id: "orthopedic", name: "Orthopedic Physiotherapy", icon: Bone, photo: photos.check, alt: "A physiotherapist testing how far a knee bends",
    short: "For bones, joints, muscles and ligaments that hurt or have stopped moving well.",
    text: "We test movement and strength to find what is limiting you, then combine hands-on treatment with exercises that load the area a little more each week.",
    benefits: ["A clear explanation of the problem", "Better movement in stiff joints", "Strength for daily tasks"] },
  { id: "sports", name: "Sports Injury Rehabilitation", icon: Activity, photo: photos.calf, alt: "A physiotherapist working on a tight calf muscle",
    short: "From the first sprain or strain to a confident return to your sport.",
    text: "Rehabilitation moves in stages: settle the injury, restore movement, rebuild strength, then practise the running, jumping or throwing your sport needs.",
    benefits: ["Stage-by-stage plan", "Balance and control training", "Checks before you return to play"] },
  { id: "back-neck", name: "Back and Neck Pain Treatment", icon: MoveVertical, photo: photos.back, alt: "A therapist pressing along the lower back",
    short: "For stiffness, aches and pain that travels into an arm or leg.",
    text: "We look for the positions that ease your pain, loosen what has tightened, and train the muscles that support your spine at work and at home.",
    benefits: ["Positions that bring relief", "Safer bending and lifting", "Advice for your desk, bed and phone"] },
  { id: "post-surgical", name: "Post-Surgical Rehabilitation", icon: Bandage, photo: photos.laser, alt: "A therapist treating a knee on a couch",
    short: "Careful, steady recovery after an operation on a joint, bone or ligament.",
    text: "We work within your surgeon's instructions. Early sessions protect the repair and reduce stiffness. Later sessions rebuild strength and confidence.",
    benefits: ["Follows your surgeon's protocol", "Movement restored gradually", "Help with walking and stairs"] },
  { id: "neurological", name: "Neurological Physiotherapy", icon: Brain, photo: photos.couple, alt: "An older couple walking together in a park",
    short: "Movement, balance and walking after a stroke or with a nerve condition.",
    text: "Repeating useful, everyday movements helps the brain and body relearn them. We practise standing, walking and arm use, and show your family how to help safely.",
    benefits: ["Balance and walking practice", "Hand and arm tasks from daily life", "Guidance for family members"] },
  { id: "posture", name: "Posture Correction", icon: PersonStanding, photo: photos.desk, alt: "A woman at a desk holding her sore back", position: "80% 50%",
    short: "For bodies that spend long hours at a desk, a machine or on a phone.",
    text: "There is no single perfect posture. We help you change position more often, strengthen what tires first, and set up your workspace to suit you.",
    benefits: ["Workspace and phone habits", "Upper back and neck strength", "Short movement breaks that fit your day"] },
  { id: "joint", name: "Joint Pain Management", icon: HeartPulse, photo: photos.knee, alt: "A man holding his sore knee",
    short: "For knees, hips and shoulders that ache with use or feel stiff in the morning.",
    text: "Stronger muscles take load off a sore joint. We build that strength at a level your joint accepts and help you pace the activities that flare it up.",
    benefits: ["Exercise matched to your joint", "Ways to manage flare-ups", "Easier stairs, walking and sitting"] },
  { id: "exercise", name: "Exercise Therapy", icon: Dumbbell, photo: photos.floor, alt: "A woman exercising on a mat at home",
    short: "A personal exercise programme with someone watching your form.",
    text: "The right exercise at the right dose. We choose a few that matter for you, teach them properly, and adjust them as you get stronger.",
    benefits: ["Few exercises, done well", "Progress you can see", "A routine for home"] },
  { id: "womens-health", name: "Women's Health Physiotherapy", icon: Flower2, photo: photos.park, alt: "A smiling woman warming up in a park", position: "60% 30%",
    short: "Support through pregnancy, after birth and for pelvic floor concerns.",
    text: "A private conversation comes first. Care can include pelvic floor training, help with back and pelvic pain, and a gradual return to exercise after birth.",
    benefits: ["Private, respectful sessions", "Pelvic floor and core training", "Gradual return to activity"] },
];
