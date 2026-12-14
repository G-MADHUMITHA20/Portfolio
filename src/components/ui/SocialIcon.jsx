import { Code2, Github, Globe, Linkedin, Mail } from 'lucide-react';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  coding: Code2,
  email: Mail,
};

export function SocialIcon({ id, size = 16 }) {
  const Icon = ICON_MAP[id] || Globe;
  return <Icon size={size} strokeWidth={1.85} aria-hidden="true" />;
}
