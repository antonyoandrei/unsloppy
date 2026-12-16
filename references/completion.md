# When is the interface ready?

## Decide the target
Name the actual destination (local demo, portable file, preview or production) and the main tasks. Respect build and publishing limits. A working demo can be ready for a presentation while deployment remains out of scope. Use separate verdicts for different projects and targets. Scale the checks to the brief.

## Close the loop
1. Map each user task to its entry point, success state, recovery path, and affected shared components. Record the initial state and issues. Use disposable data for actions that change state.
2. Run the relevant checks below. For implementation work, fix each reproducible in-scope failure at its source, rerun the failing branch and its reverse, then check neighboring screens that share the component. Keep regression tests for failures when the project supports them.
3. Reopen what the user actually receives after the last edit. Exercise a main task and the repaired branches against that version. A temporary override, a passing build or source changes alone cannot verify delivery. If an excluded artifact is stale, identify it separately.
4. Repeat while an authorized fix or test can materially change the verdict. Stop when the relevant checks pass or a concrete blocker remains. Preserve meaningful functionality and user constraints. Do not drop a failing check to obtain a better result.

## When the work is split
If the host can run parallel agents or subagents, give each one its own module or files and the same definition of done. Write the acceptance rules into each brief: open the result in a real browser, operate every control, no console errors, no overlap at desktop and phone sizes, data survives a reload. Keep at least one reviewer read-only and send failures back to the owner. A worker’s report is not evidence. Rerun the checks on the combined result.

## Evidence table
Use these rows for a whole interface. For a targeted fix, include only affected rows. Write in the user's language. For several projects, put them in adjacent columns. Give one short observation per cell.

| Criterion | Evidence for ✓ |
| --- | --- |
| Design and clarity | Inspect the actual screens at both sizes. The main action is clear, the visual hierarchy fits the product, and extra controls or text have a purpose. |
| Core tasks | Complete the main journey, including relevant details, overlays, validation, recovery and return navigation. Where they apply, try a failed request, a repeated submission and an oversized upload. Confirm the outcome, not just a click. |
| Responsive layout | Inspect desktop, narrow mobile and a short viewport for constrained panels. Check long content, overflow, aligned peers, input sizing, visible actions and scroll reach. |
| Motion and stability | Justify the [motion choice](art.md) by what the user can follow or do. Check that instant updates preserve feedback, focus and position. Verify each retained transition in both directions using the [frame probe](../scripts/audit-transition.js) or equivalent. Confirm stable anchors or continuous resizing, including reduced motion and a rapid reversal. |
| Access and limits | Where the product has accounts, payments or quotas: with two test accounts, swap an identifier to read or edit the other’s data; call a disabled or exhausted action directly; send parallel requests against a limit; reuse a one-time link; enter markup in user text and confirm it renders as text; open a private page logged out. Run each attempt. Reading the code alone is not proof. |
| Accessibility | Check semantic headings, names in the accessibility tree at each breakpoint, keyboard operation, visible focus, focus recovery, error messages and dialog dismissal. State the tested scope. A spot check cannot establish full compliance. |
| Delivery | Open the intended URL or file without test overrides. Confirm the corrected interaction, working resources and absence of task-blocking errors. |

Use **✓ Verified** for evidence-backed passes, **✗ Fails** for a reproduced defect and **? Unverified** for missing, conflicting or inconclusive evidence. Use **— Outside scope** only with a reason. Give a ready verdict only if every applicable row is verified. For a failure or unknown, give the shortest reproduction or the missing check. Separate completed changes from recommendations. Skip scores, unsupported guarantees and automatic green marks.

## Transitions that are easy to miss
- Compare the original action with a simpler or immediate version. Check repeated use, interruptions and reduced motion. If an effect was removed, confirm the next action still works without a completion event. Separate technical defects from design choices.
- Trace every shared image back to its actual trigger. Run the [return checks](transitions.md) before marking motion or the return journey complete. Record the worst edge error, lost frames or duplicate handoff, the device sizes and the dismissal paths. Reopen, change the panel height, scroll and repeat. An untested exit remains unverified.
- Remove a middle item and the last item. Undo both. Compare the empty view, recommendations, totals, action bar and footer. If an element unmounts, sample a persistent parent. Check keyboard focus on removal, dismissal and restoration.
- Search, filter by another control, reach zero results and clear each way. Type again during motion. Verify counts, scroll position and nearby controls. If a list has a fixed outer frame, measure the inner region too.
- Test an option inside an already open panel. Verify both the short and tall state, then reverse midway. Check the same panel with short and overflowing content. Compare actual content and action edges on tall and short screens, with classic and overlay scrollbars. A stable width can still be misaligned. With reduced motion expect immediate, usable results.
- Prefer stable positions when practical. If content must reflow, [measure the region and its neighbors](transitions.md) and make travel continuous. A fading row can still leave a jumping parent.

Use the [page](../scripts/audit-page.js) and [layout](../scripts/audit-layout.js) probes as leads. Inspect flags manually, especially hidden labels, duplicate names, heading levels and empty states. An empty array says nothing about unexercised interactions.
