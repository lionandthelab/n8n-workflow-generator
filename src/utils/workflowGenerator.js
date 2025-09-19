// Utility functions for n8n workflow generation using Context7 knowledge

/**
 * Generate a unique node ID
 */
export const generateNodeId = (prefix = 'node') => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Generate node position based on index and layout
 */
export const generateNodePosition = (index, layout = 'horizontal') => {
  if (layout === 'horizontal') {
    return [200 + (index * 200), 300];
  } else if (layout === 'vertical') {
    return [400, 200 + (index * 150)];
  }
  return [200 + (index * 200), 300];
};

/**
 * Common n8n node types and their configurations
 */
export const nodeTypes = {
  trigger: {
    manual: 'n8n-nodes-base.manualTrigger',
    webhook: 'n8n-nodes-base.webhook',
    schedule: 'n8n-nodes-base.cron',
    emailTrigger: 'n8n-nodes-base.emailReadImap'
  },
  communication: {
    gmail: 'n8n-nodes-base.gmail',
    slack: 'n8n-nodes-base.slack',
    discord: 'n8n-nodes-base.discord',
    telegram: 'n8n-nodes-base.telegram'
  },
  data: {
    googleSheets: 'n8n-nodes-base.googleSheets',
    notion: 'n8n-nodes-base.notion',
    postgres: 'n8n-nodes-base.postgres',
    mysql: 'n8n-nodes-base.mySql',
    airtable: 'n8n-nodes-base.airtable'
  },
  ai: {
    openai: 'n8n-nodes-base.openAi',
    anthropic: 'n8n-nodes-base.anthropic'
  },
  logic: {
    if: 'n8n-nodes-base.if',
    merge: 'n8n-nodes-base.merge',
    code: 'n8n-nodes-base.code',
    set: 'n8n-nodes-base.set'
  },
  http: {
    httpRequest: 'n8n-nodes-base.httpRequest',
    webhook: 'n8n-nodes-base.webhook'
  }
};

/**
 * Default parameters for common nodes
 */
export const defaultNodeParameters = {
  [nodeTypes.trigger.manual]: {},
  [nodeTypes.trigger.webhook]: {
    httpMethod: 'POST',
    path: 'webhook',
    responseMode: 'onReceived'
  },
  [nodeTypes.trigger.schedule]: {
    rule: {
      interval: [{
        field: 'cronExpression',
        expression: '0 9 * * *' // Daily at 9 AM
      }]
    }
  },
  [nodeTypes.communication.gmail]: {
    operation: 'send',
    subject: '=Generated Email',
    message: '=This is a generated email from n8n workflow'
  },
  [nodeTypes.communication.slack]: {
    operation: 'postMessage',
    channel: '#general',
    text: '=Notification from n8n workflow'
  },
  [nodeTypes.communication.discord]: {
    operation: 'sendMessage',
    content: '=Notification from n8n workflow'
  },
  [nodeTypes.data.googleSheets]: {
    operation: 'append',
    documentId: 'your-sheet-id',
    sheetName: 'Sheet1'
  },
  [nodeTypes.data.notion]: {
    operation: 'create',
    resource: 'page'
  },
  [nodeTypes.ai.openai]: {
    resource: 'chat',
    operation: 'message',
    model: 'gpt-3.5-turbo',
    messages: [{
      role: 'user',
      content: '=Analyze this data: {{ $json }}'
    }]
  },
  [nodeTypes.logic.code]: {
    mode: 'runOnceForAllItems',
    jsCode: 'return items;'
  },
  [nodeTypes.logic.if]: {
    conditions: {
      boolean: [{
        value1: '={{ $json.condition }}',
        operation: 'equal',
        value2: true
      }]
    }
  }
};

/**
 * Analyze user input and suggest appropriate nodes
 */
export const analyzeUserInput = (input) => {
  const inputLower = input.toLowerCase();
  const suggestions = [];

  // Trigger analysis
  if (inputLower.includes('webhook') || inputLower.includes('api')) {
    suggestions.push({ type: 'trigger', subtype: 'webhook' });
  } else if (inputLower.includes('schedule') || inputLower.includes('매일') || inputLower.includes('시간')) {
    suggestions.push({ type: 'trigger', subtype: 'schedule' });
  } else {
    suggestions.push({ type: 'trigger', subtype: 'manual' });
  }

  // Communication analysis
  if (inputLower.includes('gmail') || inputLower.includes('이메일')) {
    suggestions.push({ type: 'communication', subtype: 'gmail' });
  }
  if (inputLower.includes('slack')) {
    suggestions.push({ type: 'communication', subtype: 'slack' });
  }
  if (inputLower.includes('discord')) {
    suggestions.push({ type: 'communication', subtype: 'discord' });
  }
  if (inputLower.includes('telegram')) {
    suggestions.push({ type: 'communication', subtype: 'telegram' });
  }

  // Data analysis
  if (inputLower.includes('sheets') || inputLower.includes('스프레드시트')) {
    suggestions.push({ type: 'data', subtype: 'googleSheets' });
  }
  if (inputLower.includes('notion')) {
    suggestions.push({ type: 'data', subtype: 'notion' });
  }
  if (inputLower.includes('postgres') || inputLower.includes('postgresql')) {
    suggestions.push({ type: 'data', subtype: 'postgres' });
  }

  // AI analysis
  if (inputLower.includes('openai') || inputLower.includes('ai') || inputLower.includes('분석')) {
    suggestions.push({ type: 'ai', subtype: 'openai' });
  }

  return suggestions;
};

/**
 * Create a basic workflow structure
 */
export const createWorkflowStructure = (name, description = '') => {
  const workflowId = generateNodeId('workflow');

  return {
    meta: {
      templateCredsSetupCompleted: true,
      instanceId: workflowId
    },
    nodes: [],
    connections: {},
    active: false,
    settings: {
      executionOrder: 'v1'
    },
    id: workflowId,
    name: name,
    tags: ['generated', 'context7'],
    ...(description && { description })
  };
};

/**
 * Create a node with proper structure
 */
export const createNode = (type, name, parameters = {}, position = [0, 0]) => {
  const nodeId = generateNodeId();

  return {
    parameters: { ...defaultNodeParameters[type], ...parameters },
    id: nodeId,
    name: name,
    type: type,
    typeVersion: 1,
    position: position
  };
};

/**
 * Add connection between nodes
 */
export const addConnection = (connections, fromNode, toNode, outputIndex = 0, inputIndex = 0) => {
  if (!connections[fromNode]) {
    connections[fromNode] = { main: [[]] };
  }

  if (!connections[fromNode].main[outputIndex]) {
    connections[fromNode].main[outputIndex] = [];
  }

  connections[fromNode].main[outputIndex].push({
    node: toNode,
    type: 'main',
    index: inputIndex
  });

  return connections;
};

/**
 * Validate workflow structure
 */
export const validateWorkflow = (workflow) => {
  const errors = [];

  if (!workflow.nodes || !Array.isArray(workflow.nodes)) {
    errors.push('Workflow must have a nodes array');
  }

  if (!workflow.connections || typeof workflow.connections !== 'object') {
    errors.push('Workflow must have a connections object');
  }

  if (workflow.nodes && workflow.nodes.length === 0) {
    errors.push('Workflow must have at least one node');
  }

  // Check for duplicate node names
  if (workflow.nodes) {
    const nodeNames = workflow.nodes.map(node => node.name);
    const duplicates = nodeNames.filter((name, index) => nodeNames.indexOf(name) !== index);
    if (duplicates.length > 0) {
      errors.push(`Duplicate node names found: ${duplicates.join(', ')}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
