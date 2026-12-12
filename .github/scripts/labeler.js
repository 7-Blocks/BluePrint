async function run({ github, context }) {
  const { default: rules } = await import("../labeler-config.js");
  const issue = context.payload.issue;
  if (!issue || issue.pull_request) return;

  const content = `${issue.title || ""}\n${issue.body || ""}`;
  const existingLabels = new Set((issue.labels || []).map((label) => (
    typeof label === "string" ? label : label.name
  )));
  const labels = rules
    .filter(({ pattern }) => pattern.test(content))
    .map(({ label }) => label)
    .filter((label) => !existingLabels.has(label));

  if (labels.length === 0) return;

  await github.rest.issues.addLabels({
    owner: context.repo.owner,
    repo: context.repo.repo,
    issue_number: issue.number,
    labels,
  });
}

module.exports = { run };
