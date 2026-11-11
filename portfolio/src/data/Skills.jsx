export const skills = [
  { name: 'JavaScript', level: 90, category: 'language' },
  { name: 'TypeScript', level: 80, category: 'language' },
  { name: 'Python', level: 85, category: 'language' },
  { name: 'React', level: 90, category: 'framework' },
  { name: 'Node.js', level: 85, category: 'framework' },
  { name: 'Express', level: 80, category: 'framework' },
  { name: 'React Native', level: 75, category: 'framework' },
  { name: 'MongoDB', level: 80, category: 'database' },
  { name: 'SQL', level: 75, category: 'database' },
  { name: 'Firebase', level: 80, category: 'backend' },
  { name: 'Git', level: 90, category: 'tool' },
  { name: 'GitHub', level: 90, category: 'tool' },
  { name: 'Linux', level: 75, category: 'tool' },
  { name: 'Docker', level: 70, category: 'tool' },
  { name: 'OpenCV', level: 70, category: 'library' },
  { name: 'REST APIs', level: 85, category: 'architecture' },
];

export const skillCategories = [
  { id: 'language', label: 'LANGUAGES' },
  { id: 'framework', label: 'FRAMEWORKS' },
  { id: 'database', label: 'DATABASES' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'tool', label: 'TOOLS' },
  { id: 'library', label: 'LIBRARIES' },
  { id: 'architecture', label: 'ARCHITECTURE' },
];

export function getSkillsByCategory(category) {
  return skills.filter(s => s.category === category);
}

export function getAllCategories() {
  return skillCategories;
}