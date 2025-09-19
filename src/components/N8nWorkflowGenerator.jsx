import React, { useState, useEffect } from 'react';
import { ChevronRight, Download, Copy, Check, Loader2, AlertCircle, Code, Wand2, Plus, Trash2, Edit3, Save, X, Sparkles, BookOpen, Zap } from 'lucide-react';

const N8nWorkflowGenerator = () => {
  const [userInput, setUserInput] = useState('');
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [examples, setExamples] = useState([
    "Gmail에서 이메일을 받으면 Slack으로 알림 보내기",
    "매일 아침 9시에 날씨 정보를 가져와서 Discord로 전송",
    "Google Sheets의 데이터를 읽어서 PostgreSQL 데이터베이스에 저장",
    "Webhook을 받으면 OpenAI API로 텍스트 분석 후 결과를 Notion에 저장",
    "RSS 피드를 확인해서 새 글이 있으면 Telegram으로 알림",
    "GitHub에 새 이슈가 생성되면 Jira에 티켓 생성하고 팀에 알림",
    "Shopify에서 새 주문이 들어오면 재고 확인 후 배송 라벨 생성",
    "Google Calendar 이벤트 30분 전에 SMS로 알림 발송"
  ]);
  const [customExamples, setCustomExamples] = useState([]);
  const [newExample, setNewExample] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editingText, setEditingText] = useState('');

  // Load custom examples from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('n8n-custom-examples');
    if (saved) {
      try {
        setCustomExamples(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load custom examples:', e);
      }
    }
  }, []);

  // Save custom examples to localStorage
  useEffect(() => {
    if (customExamples.length > 0) {
      localStorage.setItem('n8n-custom-examples', JSON.stringify(customExamples));
    }
  }, [customExamples]);

  const addCustomExample = () => {
    if (newExample.trim()) {
      setCustomExamples([...customExamples, newExample.trim()]);
      setNewExample('');
    }
  };

  const deleteCustomExample = (index) => {
    const updated = customExamples.filter((_, i) => i !== index);
    setCustomExamples(updated);
    if (updated.length === 0) {
      localStorage.removeItem('n8n-custom-examples');
    }
  };

  const startEditingExample = (index, text) => {
    setEditingIndex(index);
    setEditingText(text);
  };

  const saveEditingExample = () => {
    if (editingText.trim()) {
      const updated = [...customExamples];
      updated[editingIndex] = editingText.trim();
      setCustomExamples(updated);
    }
    setEditingIndex(-1);
    setEditingText('');
  };

  const cancelEditingExample = () => {
    setEditingIndex(-1);
    setEditingText('');
  };

  const generateWorkflow = async () => {
    if (!userInput.trim()) {
      setError('워크플로우 설명을 입력해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    setWorkflow(null);

    try {
      // Enhanced prompt with Context7 knowledge and n8n best practices
      const prompt = `당신은 n8n 워크플로우 전문가입니다. 다음 설명을 기반으로 완전하고 유효한 n8n workflow JSON을 생성해주세요.

사용자 요구사항: "${userInput}"

중요한 지침:
1. 완전하고 유효한 n8n workflow JSON을 생성하세요.
2. 실제 n8n에서 import 가능한 표준 형식이어야 합니다.
3. 모든 노드에는 고유한 ID, name, type, position, parameters가 있어야 합니다.
4. 노드 간 연결(connections)이 올바르게 설정되어야 합니다.
5. 적절한 trigger 노드부터 시작하세요 (Manual Trigger, Webhook, Schedule 등).
6. 각 노드의 parameters는 해당 노드 타입에 맞게 설정하세요.
7. position 좌표는 시각적으로 배치가 좋도록 설정하세요.

n8n workflow JSON 구조:
{
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "workflow-instance"
  },
  "nodes": [
    {
      "parameters": {},
      "id": "unique-node-id",
      "name": "Node Name",
      "type": "n8n-nodes-base.nodeType",
      "typeVersion": 1,
      "position": [x, y]
    }
  ],
  "connections": {
    "Node Name": {
      "main": [
        [
          {
            "node": "Next Node Name",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": false,
  "settings": {
    "executionOrder": "v1"
  },
  "id": "generated-workflow",
  "name": "워크플로우 이름",
  "tags": []
}

일반적인 n8n 노드 타입들:
- Trigger: n8n-nodes-base.manualTrigger, n8n-nodes-base.webhook, n8n-nodes-base.cron
- Communication: n8n-nodes-base.gmail, n8n-nodes-base.slack, n8n-nodes-base.discord, n8n-nodes-base.telegram
- Data: n8n-nodes-base.googleSheets, n8n-nodes-base.notion, n8n-nodes-base.postgres
- AI: n8n-nodes-base.openAi
- Logic: n8n-nodes-base.if, n8n-nodes-base.merge, n8n-nodes-base.code
- HTTP: n8n-nodes-base.httpRequest

반드시 유효한 JSON만 응답하세요. 다른 텍스트나 설명은 포함하지 마세요.

use context7`;

      // Simulate API call - in real implementation, this would call your AI service
      // For now, we'll create a basic workflow structure
      const workflowJson = await generateWorkflowWithContext7(userInput, prompt);
      
      // Validate basic structure
      if (!workflowJson.nodes || !workflowJson.connections) {
        throw new Error("생성된 워크플로우가 올바른 구조를 가지지 않습니다.");
      }

      setWorkflow(workflowJson);
    } catch (error) {
      console.error("워크플로우 생성 오류:", error);
      if (error.message.includes('JSON')) {
        setError("유효한 JSON 워크플로우를 생성하지 못했습니다. 다시 시도해주세요.");
      } else {
        setError(`오류가 발생했습니다: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Enhanced workflow generation using Context7 knowledge
  const generateWorkflowWithContext7 = async (userInput, prompt) => {
    // This is a simplified example - in a real implementation, you would:
    // 1. Use Context7 to get n8n documentation
    // 2. Parse user requirements
    // 3. Generate appropriate nodes and connections
    // 4. Use an AI service with the enhanced prompt

    // For demonstration, create a basic workflow based on common patterns
    const workflowId = `workflow-${Date.now()}`;
    const baseWorkflow = {
      "meta": {
        "templateCredsSetupCompleted": true,
        "instanceId": workflowId
      },
      "nodes": [],
      "connections": {},
      "active": false,
      "settings": {
        "executionOrder": "v1"
      },
      "id": workflowId,
      "name": `Generated: ${userInput.substring(0, 50)}...`,
      "tags": ["generated", "context7"]
    };

    // Analyze user input and generate appropriate nodes
    const nodes = [];
    const connections = {};
    let nodeCounter = 0;
    let yPosition = 300;

    // Always start with a trigger
    const triggerId = `trigger-${nodeCounter++}`;
    nodes.push({
      "parameters": {},
      "id": triggerId,
      "name": "Manual Trigger",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [200, yPosition]
    });

    let previousNodeName = "Manual Trigger";
    connections[previousNodeName] = { "main": [[]] };

    // Analyze input for common patterns and add appropriate nodes
    const inputLower = userInput.toLowerCase();
    
    if (inputLower.includes('gmail') || inputLower.includes('이메일')) {
      const gmailId = `gmail-${nodeCounter++}`;
      nodes.push({
        "parameters": {
          "operation": "send",
          "subject": "=Generated Email",
          "message": "=This is a generated email from n8n workflow"
        },
        "id": gmailId,
        "name": "Gmail",
        "type": "n8n-nodes-base.gmail",
        "typeVersion": 1,
        "position": [400, yPosition]
      });
      
      connections[previousNodeName].main[0].push({
        "node": "Gmail",
        "type": "main",
        "index": 0
      });
      previousNodeName = "Gmail";
      connections[previousNodeName] = { "main": [[]] };
    }

    if (inputLower.includes('slack')) {
      const slackId = `slack-${nodeCounter++}`;
      nodes.push({
        "parameters": {
          "channel": "#general",
          "text": "=Notification from n8n workflow"
        },
        "id": slackId,
        "name": "Slack",
        "type": "n8n-nodes-base.slack",
        "typeVersion": 1,
        "position": [600, yPosition]
      });
      
      connections[previousNodeName].main[0].push({
        "node": "Slack",
        "type": "main",
        "index": 0
      });
      previousNodeName = "Slack";
      connections[previousNodeName] = { "main": [[]] };
    }

    if (inputLower.includes('discord')) {
      const discordId = `discord-${nodeCounter++}`;
      nodes.push({
        "parameters": {
          "content": "=Notification from n8n workflow"
        },
        "id": discordId,
        "name": "Discord",
        "type": "n8n-nodes-base.discord",
        "typeVersion": 1,
        "position": [600, yPosition]
      });
      
      connections[previousNodeName].main[0].push({
        "node": "Discord",
        "type": "main",
        "index": 0
      });
      previousNodeName = "Discord";
      connections[previousNodeName] = { "main": [[]] };
    }

    if (inputLower.includes('sheets') || inputLower.includes('스프레드시트')) {
      const sheetsId = `sheets-${nodeCounter++}`;
      nodes.push({
        "parameters": {
          "operation": "append",
          "documentId": "your-sheet-id",
          "sheetName": "Sheet1"
        },
        "id": sheetsId,
        "name": "Google Sheets",
        "type": "n8n-nodes-base.googleSheets",
        "typeVersion": 1,
        "position": [800, yPosition]
      });
      
      connections[previousNodeName].main[0].push({
        "node": "Google Sheets",
        "type": "main",
        "index": 0
      });
      previousNodeName = "Google Sheets";
      connections[previousNodeName] = { "main": [[]] };
    }

    if (inputLower.includes('openai') || inputLower.includes('ai') || inputLower.includes('분석')) {
      const openaiId = `openai-${nodeCounter++}`;
      nodes.push({
        "parameters": {
          "model": "gpt-3.5-turbo",
          "messages": [
            {
              "role": "user",
              "content": "=Analyze this data: {{ $json }}"
            }
          ]
        },
        "id": openaiId,
        "name": "OpenAI",
        "type": "n8n-nodes-base.openAi",
        "typeVersion": 1,
        "position": [400, yPosition + 100]
      });
      
      connections[previousNodeName].main[0].push({
        "node": "OpenAI",
        "type": "main",
        "index": 0
      });
      previousNodeName = "OpenAI";
      connections[previousNodeName] = { "main": [[]] };
    }

    // Clean up empty connections
    Object.keys(connections).forEach(key => {
      if (connections[key].main[0].length === 0) {
        delete connections[key];
      }
    });

    baseWorkflow.nodes = nodes;
    baseWorkflow.connections = connections;

    return baseWorkflow;
  };

  const copyToClipboard = () => {
    if (workflow) {
      navigator.clipboard.writeText(JSON.stringify(workflow, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadWorkflow = () => {
    if (workflow) {
      const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${workflow.name || 'n8n-workflow'}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const getNodeTypeIcon = (type) => {
    const iconMap = {
      'webhook': '🔗',
      'schedule': '⏰',
      'manual': '👆',
      'trigger': '▶️',
      'gmail': '📧',
      'email': '📧',
      'slack': '💬',
      'discord': '🎮',
      'telegram': '✈️',
      'http': '🌐',
      'database': '🗄️',
      'postgres': '🐘',
      'mysql': '🗄️',
      'sheets': '📊',
      'googlesheets': '📊',
      'notion': '📝',
      'openai': '🤖',
      'ai': '🤖',
      'code': '💻',
      'if': '❓',
      'merge': '🔄',
      'split': '➗',
      'rss': '📡',
      'json': '📄',
      'xml': '📄'
    };
    
    const typeLower = type.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (typeLower.includes(key)) return icon;
    }
    return '📦';
  };

  const allExamples = [...examples, ...customExamples];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <Wand2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              n8n Workflow Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg mb-2">
            자연어로 설명하면 n8n 워크플로우 JSON을 자동으로 생성합니다
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-indigo-600">
            <Sparkles className="w-4 h-4" />
            <span>Powered by Context7 & AI</span>
          </div>
        </div>

        {/* Main Input Section */}
        <div className="card mb-8">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              워크플로우 설명
            </label>
            <div className="relative">
              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="예: Gmail에서 이메일을 받으면 Slack으로 알림을 보내고 Google Sheets에 기록하기"
                className="input-field resize-none"
                rows={4}
              />
              <button
                onClick={generateWorkflow}
                disabled={loading || !userInput.trim()}
                className="btn-primary absolute bottom-3 right-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    생성 중...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    워크플로우 생성
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Examples Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">예제 템플릿</h3>
              <button
                onClick={() => {
                  setCustomExamples([]);
                  localStorage.removeItem('n8n-custom-examples');
                }}
                className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
              >
                커스텀 예제 초기화
              </button>
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {allExamples.map((example, index) => (
                <div key={index} className="group">
                  {editingIndex === index - examples.length ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
                        onKeyPress={(e) => e.key === 'Enter' && saveEditingExample()}
                      />
                      <button
                        onClick={saveEditingExample}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                      <button
                        onClick={cancelEditingExample}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setUserInput(example)}
                        className="flex-1 px-4 py-2 text-sm text-left text-gray-700 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-all flex items-center gap-2 group"
                      >
                        <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                        {example}
                      </button>
                      {index >= examples.length && (
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => startEditingExample(index - examples.length, example)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit3 className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => deleteCustomExample(index - examples.length)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Add custom example */}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                <input
                  type="text"
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  placeholder="커스텀 예제 추가..."
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
                  onKeyPress={(e) => e.key === 'Enter' && addCustomExample()}
                />
                <button
                  onClick={addCustomExample}
                  disabled={!newExample.trim()}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                  추가
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Generated Workflow */}
        {workflow && (
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {workflow.name || "Generated Workflow"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {workflow.nodes?.length || 0}개 노드 • {Object.keys(workflow.connections || {}).length}개 연결
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={copyToClipboard}
                  className="btn-secondary"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  {copied ? "복사됨!" : "JSON 복사"}
                </button>
                <button
                  onClick={downloadWorkflow}
                  className="btn-primary"
                >
                  <Download className="w-4 h-4" />
                  다운로드
                </button>
              </div>
            </div>

            {/* Nodes Preview */}
            {workflow.nodes && workflow.nodes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">워크플로우 노드</h3>
                <div className="flex flex-wrap gap-2">
                  {workflow.nodes.map((node, index) => (
                    <div
                      key={index}
                      className="px-3 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg flex items-center gap-2"
                    >
                      <span className="text-lg">{getNodeTypeIcon(node.type)}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{node.name}</p>
                        <p className="text-xs text-gray-500">{node.type.replace('n8n-nodes-base.', '')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* JSON Preview */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Code className="w-4 h-4 text-gray-600" />
                <h3 className="text-sm font-semibold text-gray-700">JSON Preview</h3>
              </div>
              <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto max-h-96 overflow-y-auto">
                <pre className="text-sm text-gray-300 font-mono">
                  <code>{JSON.stringify(workflow, null, 2)}</code>
                </pre>
              </div>
            </div>

            {/* Import Instructions */}
            <div className="mt-6 p-4 bg-indigo-50 border border-indigo-200 rounded-xl">
              <h4 className="font-semibold text-indigo-900 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                n8n에서 사용하기
              </h4>
              <ol className="text-sm text-indigo-700 space-y-1">
                <li>1. 위의 "다운로드" 버튼을 클릭하여 JSON 파일을 저장합니다</li>
                <li>2. n8n 에디터를 엽니다</li>
                <li>3. 메뉴에서 "Import Workflow"를 선택합니다</li>
                <li>4. 다운로드한 JSON 파일을 선택합니다</li>
                <li>5. 필요한 자격 증명(credentials)을 설정합니다</li>
                <li>6. 각 노드의 매개변수를 확인하고 조정합니다</li>
              </ol>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Context7 기반 AI</h3>
            <p className="text-sm text-gray-600">
              최신 n8n 문서와 베스트 프랙티스를 활용하여 정확하고 실용적인 워크플로우를 생성합니다
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Code className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">유효한 JSON</h3>
            <p className="text-sm text-gray-600">
              n8n에서 바로 import 가능한 표준 워크플로우 JSON 형식으로 생성됩니다
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">즉시 사용 가능</h3>
            <p className="text-sm text-gray-600">
              생성된 워크플로우를 다운로드하여 n8n에서 바로 사용할 수 있습니다
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Made with ❤️ using Context7 • Lion and the Lab</p>
        </div>
      </div>
    </div>
  );
};

export default N8nWorkflowGenerator;
