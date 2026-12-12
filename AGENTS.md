<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep invented no-payout showcase entries in a challenge-scoped presentation module, not auth or submission records, so they cannot create accounts, notifications, or payouts.
- Challenge reads require an authenticated user; challenge writes remain admin-only through separate per-command policies, so anonymous callers cannot bypass the app's sign-in gate.
- Load showcase values from challenge_showcase_entries through bottle-flip-showcase.ts; keep bottle-flip-preview.ts as pure presentation mapping so all app surfaces share remotely editable content without creating real activity.
