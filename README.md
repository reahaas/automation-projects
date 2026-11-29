# Automation Projects

A static GitHub Pages site showcasing large automation projects:

1. **Regression Framework**: nightly PCAP replay + DB snapshot diff (SCADAfence)
2. **Network Connectivity Checker**: customer-run pre-install gate (ping, DNS, TLS, health)
3. **Component Tests**: single service vs. real deps in Docker Compose + LocalStack
4. **AI Nightly Test Analysis**: agentic investigation, root-cause clustering, ticket matching, auto-fix PRs

## Files

- `index.html`: page content and diagrams (edit project text here)
- `script.js`: tab switching and the test-pyramid drawing
- `style.css`: styling (light and dark mode)
- `.nojekyll`: tells GitHub Pages to serve the files as they are, without running Jekyll

## Publish

GitHub repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)`.

The site will be at `https://reahaas.github.io/automation-projects/`.
