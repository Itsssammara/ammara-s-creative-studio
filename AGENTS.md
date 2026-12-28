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

- Keep phone mockups in a dedicated Reels section rather than repeating them inside case studies, so project imagery can use the full available width.
- Keep reel entries in `src/data/reels.ts` and serve video/poster files from `public/reels/` with root-relative paths, so new media appears reliably in production.
