// src/data/projects.ts

export interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
  featured: boolean;
  pipelineStages: string[];
  activeStage: number;
}

export const projects: Project[] = [
  {
    title: 'CI/CD Pipeline Automation',
    description:
      'Designed and implemented a fully automated build-test-deploy pipeline for a Node.js microservice. Integrated Jenkins with Docker and GitHub webhooks to trigger pipelines on every push. Reduced deployment time by 70% and eliminated manual release steps entirely.',
    tags: ['Jenkins', 'Docker', 'GitHub Actions', 'Node.js', 'Bash'],
    github: '#',
    featured: true,
    pipelineStages: ['git push', 'build', 'test', 'containerize', 'deploy'],
    activeStage: 4,
  },
  {
    title: 'Kubernetes Cluster Deployment',
    description:
      'Provisioned a multi-container application on a local Minikube cluster using Kubernetes manifests and Helm charts. Implemented rolling updates, liveness probes, and resource limits for production-grade reliability.',
    tags: ['Kubernetes', 'Docker', 'Helm', 'Minikube', 'YAML'],
    github: '#',
    featured: false,
    pipelineStages: ['build', 'push image', 'helm deploy', 'health check'],
    activeStage: 3,
  },
  {
    title: 'AWS Cloud Infrastructure',
    description:
      'Architected a static website hosting solution using S3 + CloudFront, provisioned an EC2 instance for a backend API, and configured IAM roles and policies via AWS CLI. All infrastructure managed through scripts.',
    tags: ['AWS', 'EC2', 'S3', 'IAM', 'Bash', 'Linux'],
    github: '#',
    featured: false,
    pipelineStages: ['provision', 'configure', 'deploy', 'verify'],
    activeStage: 3,
  },
  {
    title: 'DevOps Monitoring Stack',
    description:
      'Containerized a full observability stack using Docker Compose — log aggregation, metric collection, and a visual dashboard. Configured alerting rules and retention policies for a realistic production monitoring setup.',
    tags: ['Docker Compose', 'Linux', 'Bash', 'YAML'],
    github: '#',
    featured: false,
    pipelineStages: ['compose up', 'scrape', 'alert', 'visualize'],
    activeStage: 2,
  },
];
