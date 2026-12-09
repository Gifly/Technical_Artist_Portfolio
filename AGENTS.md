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

- Keep game entries in a shared browser-safe catalog and render the gallery and details under an Outlet-based /games layout so both views use the same project media and identifiers.
- Use bundled asset imports for game media; source-file URLs are unavailable in published output.
- Import uploaded game media through CDN asset JSON pointers and use click-to-load YouTube embeds with original-link fallbacks, because PDF video links are not raw video files.
