# Public Documentation Maintenance

## Sources and scope

Maintain product usage guides and the public AIP API reference. Use checked-in
product contracts, UI behavior, tests, and public schemas as evidence. A feature
in source code is not evidence that the feature is available in production.
Describe deployment availability only when the corresponding release is known.

Use Hast AIP as the product name. Keep action labels such as “Build an Agent”
when they describe what the user does.

Choose the guide by where the user performs the action in Hast AIP. Maintain
Hast Auto model selection and scheduled tasks in the existing `aip-agents`
guide. A `task-agent` or `task_agent` name in code or an API path does not
establish a public product or navigation group. Preserve literal API paths in
examples. Do not generate a standalone Hast Agent introduction or recreate the
Task Agent group or its pages in any locale.

When retiring a Task Agent guide, check each workflow against its current AIP entry point.
Move supported instructions into the corresponding AIP section, update inbound
links and keep retired page URLs redirecting to the relevant guides.

Private implementation access is read-only. Do not publish internal engineering
notes or copy private source trees. Keep the evidence range in the PR body;
retain detailed private source notes outside this repository.

## Method

1. Inspect the latest main branches and any existing maintenance PR first.
2. Compare changes since the last successful checkpoint. State the actual
   coverage; a focused correction is not a complete historical audit.
3. Update only the affected guides, translations, links, screenshots, navigation,
   examples, or public API snapshot. For each confirmed change, identify the page
   and section where a reader can complete the affected task in each language.
   Check the text of any overlapping PR before counting a change as covered.
4. Explain the change in terms of the user's task. Keep implementation details
   out of user-facing instructions unless the reader needs them to act.
5. Run the repository checks and review the complete diff for public safety.
6. Push one maintenance branch and create or update one PR. Re-read its head
   before merging. If it changed, review and validate the new head.
7. For an authorized mechanical correction, merge with an exact head match and
   an imperative commit message. Confirm its merge commit is on main.
8. Confirm the Staging release identifies the merged commit. Open the affected
   sections in each language and verify the instructions there before closing
   each item in the project checkpoint. Keep uncovered items open across runs.
   Daily maintenance stops at Staging. For an accepted stable product release,
   follow [RELEASES.md](RELEASES.md).

## Runtime

Use a separate workspace and private progress checkpoint for this project.
Run one writer per docs repository. Do not reset unrelated work, force-push,
broaden credentials, edit another project's settings, or create new automations.
Keep generated output and caches outside content directories and exclude them
from Git. If no correction is needed, leave the repository unchanged and record
the inspected source range. Scheduled no-change runs should be quiet.
