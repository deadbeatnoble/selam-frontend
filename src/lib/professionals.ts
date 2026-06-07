export type SessionType = "online" | "in-person";

export interface ProfessionalMeta {
  avatar: string;
  sessionTypes: SessionType[];
  bio: string;
}

const AVATAR = (name: string, bg: string) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&size=128&bold=true`;

export const PROFESSIONAL_META: Record<string, ProfessionalMeta> = {
  "Dr. Selam Tadesse": {
    avatar: AVATAR("Selam Tadesse", "0d9488"),
    sessionTypes: ["online", "in-person"],
    bio: "Specializes in anxiety, stress, and student wellness.",
  },
  "Dr. Abebe Kebede": {
    avatar: AVATAR("Abebe Kebede", "6366f1"),
    sessionTypes: ["in-person"],
    bio: "Psychiatric care with a calm, structured approach.",
  },
  "Ms. Hanna Girma": {
    avatar: AVATAR("Hanna Girma", "ec4899"),
    sessionTypes: ["online"],
    bio: "Gentle counseling for everyday emotional challenges.",
  },
  "Dr. Yonas Haile": {
    avatar: AVATAR("Yonas Haile", "14b8a6"),
    sessionTypes: ["online", "in-person"],
    bio: "Cognitive approaches for mood and motivation.",
  },
  "Dr. Meron Assefa": {
    avatar: AVATAR("Meron Assefa", "8b5cf6"),
    sessionTypes: ["online"],
    bio: "Support for depression and life transitions.",
  },
  "Mr. Daniel Worku": {
    avatar: AVATAR("Daniel Worku", "f59e0b"),
    sessionTypes: ["in-person"],
    bio: "Youth and family counseling in a safe space.",
  },
};

export function getProfessionalMeta(name: string): ProfessionalMeta {
  return (
    PROFESSIONAL_META[name] ?? {
      avatar: AVATAR(name, "64748b"),
      sessionTypes: ["online", "in-person"],
      bio: "Licensed mental health professional.",
    }
  );
}
