const LABEL = "event: ecsoc26";
const EVENT_PATTERN = /\becsoc[\s-]?26\b/i;

async function run({ github, context }) {
  const item = context.payload.issue || context.payload.pull_request;
  if (!item) return;

  const content = `${item.title || ""}\n${item.body || ""}`;
  if (!EVENT_PATTERN.test(content)) return;

  const currentLabels = new Set((item.labels || []).map((label) => (
    typeof label === "string" ? label : label.name
  )));
  if (currentLabels.has(LABEL)) return;

  await github.rest.issues.addLabels({
    owner: context.repo.owner,
    repo: context.repo.repo,
    issue_number: item.number,
    labels: [LABEL],
  });
}

module.exports = { run };
