
import React from 'react';
import { ShieldCheck, Users, HeartPulse, Stethoscope, ClipboardCheck, Sparkles } from 'lucide-react';

export const CLINIC_NAME = "RABBANI HOMEOPATHIC CLINIC";
export const DOCTOR_NAME = "M. IRFAN RABBANI, BHMS";
export const DOCTOR_TITLE = "Homeopathic Doctor";
export const TAGLINE = "Health That Brings Happiness Every Moment";
export const SUB_TAGLINE = "Homeopathy is a Natural Way of Healing";
export const ADDRESS = "Mian Khan Road, Near Dairy Chowk, Sargodha, Pakistan";
export const PHONE_1 = "0345-3800037";
export const PHONE_2 = "0300-6053892";
export const EMAIL = "irfanrabbaani@gmail.com";

export const SERVICES = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-teal-600" />,
    title: "Natural and Safe",
    description: "Purely homeopathic medicines that are safe and effective."
  },
  {
    icon: <Users className="w-6 h-6 text-teal-600" />,
    title: "All Age Groups",
    description: "Specialized treatment for children, adults, and elderly patients."
  },
  {
    icon: <HeartPulse className="w-6 h-6 text-teal-600" />,
    title: "Long-term Healing",
    description: "Focusing on the root cause with minimal side effects."
  },
  {
    icon: <Stethoscope className="w-6 h-6 text-teal-600" />,
    title: "Personalized Care",
    description: "Individual patient care and careful diagnosis for every case."
  },
  {
    icon: <ClipboardCheck className="w-6 h-6 text-teal-600" />,
    title: "Individual Diagnosis",
    description: "Detailed analysis of symptoms for effective remedy selection."
  },
  {
    icon: <Sparkles className="w-6 h-6 text-teal-600" />,
    title: "Professional Consultation",
    description: "Expert advice from a qualified BHMS professional."
  }
];
