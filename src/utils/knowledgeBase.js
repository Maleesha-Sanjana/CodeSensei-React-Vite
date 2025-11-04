export const isITQuery = (query) => {
  if (!query) return false;
  const q = query.toLowerCase();
  
  const codePattern = /(\bfunction\b|\bclass\b|=>|\{\}|;|const\s+|let\s+|def\s+|print\(|for\s*\(|while\s*\(|if\s*\(|try\s*\{?)/i;
  if (codePattern.test(query)) {
    return true;
  }

  const itTerms = [
    'variable', 'variables', 'var', 'let', 'const', 'assignment', 'declaration',
    'loop', 'loops', 'for', 'while', 'foreach', 'iteration', 'iterate',
    'function', 'functions', 'method', 'methods', 'def', 'return', 'parameter', 'argument',
    'array', 'arrays', 'list', 'lists', 'index', 'element', 'length',
    'object', 'objects', 'dictionary', 'dict', 'key', 'value', 'property',
    'class', 'classes', 'constructor', 'inheritance', 'oop', 'object-oriented',
    'conditional', 'conditionals', 'if', 'else', 'elif', 'switch', 'case',
    'error', 'errors', 'exception', 'exceptions', 'try', 'catch', 'finally', 'throw',
    'programming', 'program', 'code', 'coding', 'developer', 'debug', 'bug', 'algorithm',
    'data structure', 'data structures', 'software', 'application', 'app',
    'html', 'css', 'javascript', 'js', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust',
    'frontend', 'backend', 'fullstack', 'full stack',
    'api', 'rest', 'json', 'xml', 'http', 'https', 'cookie', 'session', 'cors', 'ajax',
    'database', 'databases', 'sql', 'nosql', 'mysql', 'postgres', 'sqlite', 'mongodb',
    'query', 'index', 'transaction', 'schema', 'table', 'row', 'column',
    'network', 'networking', 'tcp', 'udp', 'tcp/ip', 'ip', 'ipv4', 'ipv6', 'dns', 'dhcp',
    'nat', 'subnet', 'gateway', 'router', 'switch', 'firewall', 'vpn', 'ssl', 'tls', 'ssh',
    'ftp', 'smtp', 'http/2',
    'linux', 'ubuntu', 'debian', 'windows', 'macos', 'kernel', 'process', 'thread',
    'filesystem', 'bash', 'powershell', 'cmd',
    'cloud', 'aws', 'azure', 'gcp', 'iam', 's3', 'ec2', 'lambda', 'cloudfront', 'vpc',
    'eks', 'aks', 'gke', 'docker', 'kubernetes', 'k8s', 'container', 'compose', 'helm',
    'terraform', 'ansible', 'cicd', 'ci/cd', 'pipeline',
    'security', 'cybersecurity', 'xss', 'csrf', 'sql injection', 'hash', 'encryption',
    'aes', 'rsa', 'jwt', 'oauth', 'oidc', 'sso', 'pentest',
    'git', 'github', 'gitlab', 'bitbucket', 'branch', 'merge', 'rebase', 'commit', 'tag',
    'version', 'semver',
    'cpu', 'gpu', 'ram', 'ssd', 'nvme', 'raid', 'virtualization', 'hypervisor', 'vm',
    'vmware', 'virtualbox',
    'it support', 'helpdesk', 'service desk', 'ticket', 'sla', 'monitoring', 'logging',
    'observability', 'prometheus', 'grafana', 'elk', 'splunk'
  ];
  
  return itTerms.some(t => q.includes(t));
};

export const searchKnowledgeBase = (query, knowledgeBase) => {
  if (!knowledgeBase || !knowledgeBase.topics) return [];

  const queryLower = (query || '').toLowerCase().trim();
  if (!queryLower) return [];

  const cleaned = queryLower.replace(/[^\w\s]/g, ' ');
  const stop = new Set(['what', 'is', 'are', 'how', 'do', 'does', 'can', 'could', 'tell', 'me', 
    'about', 'explain', 'the', 'a', 'an', 'of', 'in', 'to', 'for', 'on']);
  let terms = cleaned.split(/\s+/).filter(t => t && t.length > 1 && !stop.has(t));
  if (terms.length === 0) {
    terms = [queryLower];
  }

  const synonyms = {
    'array': ['list', 'lists', 'arrays'],
    'arrays': ['list', 'lists', 'array'],
    'list': ['array', 'arrays', 'lists'],
    'function': ['functions', 'method', 'methods', 'def'],
    'functions': ['function', 'method', 'methods', 'def'],
    'object': ['objects', 'dictionary', 'dict', 'dictionaries'],
    'objects': ['object', 'dictionary', 'dict', 'dictionaries'],
    'loop': ['loops', 'iterate', 'iteration', 'for', 'while'],
    'loops': ['loop', 'iterate', 'iteration', 'for', 'while'],
    'variable': ['variables', 'var', 'let', 'const'],
    'variables': ['variable', 'var', 'let', 'const'],
    'class': ['classes', 'oop'],
    'classes': ['class', 'oop'],
    'error': ['errors', 'exception', 'exceptions'],
    'exceptions': ['error', 'errors', 'exception']
  };
  
  const expanded = new Set(terms);
  terms.forEach(t => {
    const syns = synonyms[t];
    if (syns) {
      syns.forEach(s => expanded.add(s));
    }
  });
  const allTerms = Array.from(expanded);

  const wordRegexes = allTerms.map(t => 
    new RegExp(`(^|\\b)${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\b|$)`, 'i')
  );

  const results = [];

  for (const topic of knowledgeBase.topics) {
    let score = 0;
    const title = topic.title.toLowerCase();
    const desc = topic.description.toLowerCase();
    const keywords = (topic.keywords || []).map(k => k.toLowerCase());

    if (title === queryLower) {
      score += 60;
    }
    if (keywords.includes(queryLower)) {
      score += 60;
    }
    if (topic.id && topic.id.toLowerCase() === queryLower) {
      score += 50;
    }

    for (const re of wordRegexes) {
      if (re.test(title)) score += 25;
      for (const kw of keywords) {
        if (re.test(kw)) score += 30;
      }
    }

    allTerms.forEach(term => {
      if (title.includes(term)) {
        score += 15;
      }
      keywords.forEach(kw => {
        if (kw.includes(term) || term.includes(kw)) {
          score += 12;
        }
      });
      if (desc.includes(term)) {
        score += 6;
      }
    });

    (topic.commonQuestions || []).forEach(question => {
      const ql = question.toLowerCase();
      if (ql === queryLower) {
        score += 40;
      }
      wordRegexes.forEach(re => {
        if (re.test(ql)) {
          score += 15;
        }
      });
      allTerms.forEach(term => {
        if (ql.includes(term)) {
          score += 8;
        }
      });
    });

    (topic.examples || []).forEach(example => {
      const et = (example.title || '').toLowerCase();
      const ed = (example.description || '').toLowerCase();
      wordRegexes.forEach(re => {
        if (re.test(et)) {
          score += 5;
        }
        if (re.test(ed)) {
          score += 3;
        }
      });
    });

    if (score > 0) results.push({ ...topic, score });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 5);
};

export const formatResponse = (topic) => {
  let response = `## ${topic.title}\n\n${topic.description}\n\n`;
  
  if (topic.examples && topic.examples.length > 0) {
    response += `### Examples:\n\n`;
    topic.examples.forEach((example) => {
      response += `**${example.title}**\n${example.description}\n\n`;
      if (example.code) {
        const lang = getLanguageFromCode(example.code);
        response += `\`\`\`${lang}\n${example.code}\n\`\`\`\n\n`;
      }
      response += `${example.explanation}\n\n`;
    });
  }

  if (topic.commonQuestions && topic.commonQuestions.length > 0) {
    response += `### Related Questions:\n`;
    topic.commonQuestions.forEach(question => {
      response += `• ${question}\n`;
    });
  }

  return response;
};

const getLanguageFromCode = (code) => {
  if (code.includes('// JavaScript') || code.includes('let ') || code.includes('const ')) {
    return 'javascript';
  } else if (code.includes('# Python') || code.includes('def ') || code.includes('print(')) {
    return 'python';
  }
  return 'text';
};

