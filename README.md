# Washburn Soccer parent preview

GitHub Pages serves these static files from the root of main. There is no build step. To preview locally, run `python3 -m http.server 8000` in this directory and open http://localhost:8000/.

The homepage and Cup guide read content/home.json. The “Try the editor” link opens Decap CMS with its test backend, seeded with that file. Use the demo login, open Shared pages → Sylvester Cup match guide, change a kickoff, and publish. “View match guide” shows the change in the same browser. “Reset preview” restores the published values. This prototype uses browser storage so visitors can practice independently.

For shared editorial publishing, configure Decap’s [GitHub backend and OAuth provider](https://decapcms.org/docs/github-backend/) for the booster-owned repository, grant editors repository access, and replace the demo initializer with standard CMS initialization. Remove browser-storage overrides from site.js. Commits to content/home.json on main then update the site through GitHub Pages. Keep private submissions and donation processing with their respective providers.

Program links and team photos come from the existing girls’ and boys’ websites. Match times and venue remain unconfirmed.
