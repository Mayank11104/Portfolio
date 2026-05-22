// src/data/skills.ts

export interface SkillDomain {
  domain: string;
  icon: string;
  tools: string[];
  status: 'active' | 'learning';
}

export const skills: SkillDomain[] = [
  {
    domain: 'Cloud & Infrastructure',
    icon: '☁️',
    tools: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS CLI', 'Linux', 'Ubuntu'],
    status: 'active',
  },
  {
    domain: 'Containers & Orchestration',
    icon: '🐳',
    tools: ['Docker', 'Docker Compose', 'Kubernetes', 'Minikube', 'Helm'],
    status: 'active',
  },
  {
    domain: 'CI/CD & Automation',
    icon: '⚙️',
    tools: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'Bash Scripting', 'Webhooks', 'Pipeline DSL'],
    status: 'active',
  },
  {
    domain: 'Version Control',
    icon: '🌿',
    tools: ['Git', 'GitHub', 'GitLab', 'Branching Strategies', 'Pull Requests', 'Git Hooks'],
    status: 'active',
  },
  {
    domain: 'Programming',
    icon: '💻',
    tools: ['Python', 'C++', 'Bash', 'YAML', 'JSON'],
    status: 'active',
  },
  {
    domain: 'AI & Tooling',
    icon: '🤖',
    tools: ['Prompt Engineering', 'LLM Workflows', 'GitHub Copilot', 'AI-assisted Dev'],
    status: 'learning',
  },
  {
    domain: 'Operating Systems',
    icon: '🐧',
    tools: ['Linux', 'Ubuntu', 'WSL2', 'Shell Environment', 'System Administration'],
    status: 'active',
  },
  {
    domain: 'DevOps Pipeline',
    icon: '🔄',
    tools: ['git push', 'build', 'test', 'containerize', 'deploy', 'monitor'],
    status: 'active',
  },
];
