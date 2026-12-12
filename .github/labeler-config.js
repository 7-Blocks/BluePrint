module.exports = [
  { label: "accessibility", pattern: /\b(a11y|accessibility|screen reader|keyboard navigation)\b/i },
  { label: "bug", pattern: /\b(bug|broken|crash|error|fails?|not working)\b/i },
  { label: "documentation", pattern: /\b(docs?|documentation|readme|typo)\b/i },
  { label: "enhancement", pattern: /\b(feature request|enhancement|new feature|would like)\b/i },
  { label: "performance", pattern: /\b(performance|slow|latency|memory leak)\b/i },
  { label: "question", pattern: /\b(question|how do i|how can i|help needed)\b/i },
  { label: "refactoring", pattern: /\b(refactor|refactoring|technical debt|maintainability)\b/i },
  { label: "security", pattern: /\b(security|vulnerability|cve|exposure)\b/i },
  { label: "ui/ux", pattern: /\b(ui\/ux|usability|visual design|user experience)\b/i },
];
