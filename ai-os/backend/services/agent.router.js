const routingRules = [
  {
    keywords: ['code', 'function', 'debug', 'script', 'program', 'fix', 'build', 'make',
               'create', 'write', 'app', 'api', 'website', 'html', 'css', 'javascript',
               'python', 'node', 'react', 'todo', 'implement', 'develop', 'class', 'component'],
    agent: 'coding',
  },
  {
    keywords: ['research', 'find', 'search', 'scrape', 'summarize', 'article', 'explain',
               'what is', 'how does', 'tell me about', 'information'],
    agent: 'research',
  },
  {
    keywords: ['automate', 'run', 'execute', 'schedule', 'file', 'task', 'workflow', 'process'],
    agent: 'automation',
  },
];

export const agentRouterService = {
  route(input = '') {
    const lower = input.toLowerCase();
    for (const rule of routingRules) {
      if (rule.keywords.some((kw) => lower.includes(kw))) {
        return rule.agent;
      }
    }
    return 'chat';
  },
};
