# teenpatti123.com Domain Design

## Goal

Bind the existing GitHub Pages static site for the stock radar project to `teenpatti123.com` as the primary public domain.

## Current State

- The site is a static project in this repository.
- Deployment is handled by GitHub Pages via `.github/workflows/static-site.yml`.
- There is no existing `CNAME` file or custom-domain configuration in the repo.

## Chosen Approach

Use the root domain `teenpatti123.com` as the primary domain and do not require `www.teenpatti123.com`.

This keeps the public URL short and avoids adding extra DNS and redirect behavior that the project does not need.

## Implementation Scope

1. Add a `CNAME` file at the repository root with `teenpatti123.com`.
2. Ensure the Pages deployment artifact includes that file.
3. Provide the DNS records the user must add at the domain registrar or DNS provider.
4. After deployment, verify that GitHub Pages serves the site on the new domain.

## DNS Plan

The root domain should point to GitHub Pages using A records for the GitHub Pages apex endpoints:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

No `www` record is required for this rollout.

## Data Flow

- GitHub Actions continues to refresh the market JSON files and deploy the static site.
- GitHub Pages reads the repository artifact, sees the `CNAME`, and maps the deployed site to `teenpatti123.com`.
- DNS resolves `teenpatti123.com` to GitHub Pages.

## Error Handling

- If DNS is missing or incorrect, the domain will not resolve to the site.
- If the `CNAME` file is absent from the deployment artifact, GitHub Pages will keep serving the default GitHub Pages URL instead of the custom domain.
- DNS propagation may delay public availability after records are added.

## Verification

1. Confirm `CNAME` exists in the repo root with the expected domain.
2. Confirm the Pages workflow still deploys successfully.
3. Confirm DNS resolves `teenpatti123.com` to the GitHub Pages IPs.
4. Confirm `https://teenpatti123.com/` loads the stock radar site.
