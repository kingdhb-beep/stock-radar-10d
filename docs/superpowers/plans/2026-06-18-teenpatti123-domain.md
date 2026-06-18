# teenpatti123.com Domain Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bind the existing GitHub Pages stock radar site to `teenpatti123.com` without changing the site behavior.

**Architecture:** Add a repository-root `CNAME` so the GitHub Pages artifact declares the custom domain, then update project docs so DNS and validation steps are explicit. Verification is limited to local file checks plus post-deploy guidance because GitHub and registrar state are external.

**Tech Stack:** Static HTML/CSS/JS, GitHub Pages, GitHub Actions

---

### Task 1: Add GitHub Pages Custom Domain File

**Files:**
- Create: `CNAME`
- Test: `CNAME`

- [ ] **Step 1: Create the custom-domain file**

```text
teenpatti123.com
```

- [ ] **Step 2: Verify the file content exactly matches the root domain**

Run: `cat CNAME`
Expected: `teenpatti123.com`

- [ ] **Step 3: Confirm the deployment workflow will include the file**

Run: `sed -n '1,220p' .github/workflows/static-site.yml`
Expected: the `Upload static files` step uses `path: .`, which includes the repository-root `CNAME`

- [ ] **Step 4: Commit**

```bash
git add CNAME
git commit -m "chore: add teenpatti123.com pages domain"
```

### Task 2: Document the DNS Records and Rollout Steps

**Files:**
- Modify: `README.md`
- Test: `README.md`

- [ ] **Step 1: Add a custom domain deployment section**

```md
## 自定义域名

当前站点主域名为 `teenpatti123.com`。

如果需要把域名指向 GitHub Pages，请在 DNS 后台为根域名添加以下 A 记录：

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

完成后，在 GitHub Pages 设置里确认自定义域名为 `teenpatti123.com`，并等待 DNS 生效。
```

- [ ] **Step 2: Verify the documentation includes the domain and the four A records**

Run: `rg -n 'teenpatti123.com|185\\.199\\.108\\.153|185\\.199\\.109\\.153|185\\.199\\.110\\.153|185\\.199\\.111\\.153' README.md`
Expected: matches for the domain and all four GitHub Pages IPs

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: add teenpatti123.com dns setup"
```

### Task 3: Run Local Verification and Prepare Handoff

**Files:**
- Test: `CNAME`
- Test: `.github/workflows/static-site.yml`
- Test: `README.md`

- [ ] **Step 1: Verify the final custom-domain file and docs together**

Run: `cat CNAME && printf '\n---\n' && sed -n '1,220p' README.md`
Expected: `CNAME` contains `teenpatti123.com` and the README contains the GitHub Pages DNS instructions

- [ ] **Step 2: Check git status to make sure only intended files are part of this domain change**

Run: `git status --short CNAME README.md docs/superpowers/specs/2026-06-18-teenpatti123-domain-design.md docs/superpowers/plans/2026-06-18-teenpatti123-domain.md`
Expected: only the domain-related files appear in the scoped status output

- [ ] **Step 3: Prepare external follow-up checklist for the user**

```text
1. Push the repository changes to GitHub.
2. In the domain DNS panel, add the four A records for teenpatti123.com.
3. In GitHub repository Settings > Pages, confirm the custom domain is teenpatti123.com.
4. Wait for DNS propagation, then open https://teenpatti123.com/.
```

- [ ] **Step 4: Commit**

```bash
git add CNAME README.md docs/superpowers/specs/2026-06-18-teenpatti123-domain-design.md docs/superpowers/plans/2026-06-18-teenpatti123-domain.md
git commit -m "docs: plan teenpatti123.com domain rollout"
```
