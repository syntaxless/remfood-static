# Automatic deploys to dev.remfood.com

Every push to `main` that changes `site/` copies the site to Dreamhost over SSH (rsync). You can also run it by hand: GitHub → Actions → "Deploy to dev.remfood.com" → Run workflow.
The dev copy gets a `robots.txt` that blocks search engines, so it won't compete with the real remfood.com in Google.

## One-time setup

### 1. Dreamhost: create the subdomain and SSH user
1. Dreamhost panel → **Websites → Add Website** → `dev.remfood.com` (fully hosted). Note the web directory, usually `/home/<username>/dev.remfood.com`.
2. **Users → SFTP/SSH users**: make sure the user that owns that site has **SSH** (not SFTP-only) enabled.
3. Optional: enable the free Let's Encrypt certificate for `dev.remfood.com`. Until it's active, the site's force-HTTPS rule will send visitors to an https address that doesn't work yet.

### 2. Make a deploy key (on your Mac)
```bash
ssh-keygen -t ed25519 -f ~/.ssh/remfood_deploy -N "" -C "github-actions-remfood"
ssh-copy-id -i ~/.ssh/remfood_deploy.pub <username>@<server>.dreamhost.com
```
(`<server>` is the Dreamhost server name shown in the panel under the SSH user, for example `iad1-shared-b7-01`.) Check it works:
```bash
ssh -i ~/.ssh/remfood_deploy <username>@<server>.dreamhost.com 'ls'
```

### 3. Add the secrets in GitHub
Repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|---|---|
| `DREAMHOST_HOST` | `<server>.dreamhost.com` |
| `DREAMHOST_USER` | the SSH username |
| `DREAMHOST_SSH_KEY` | the whole contents of `~/.ssh/remfood_deploy` (the private key, including the BEGIN/END lines). Copy it with `pbcopy < ~/.ssh/remfood_deploy` |
| `DREAMHOST_PATH` | `/home/<username>/dev.remfood.com/` (must end in `dev.remfood.com/`; the workflow refuses anything else) |

Then run the workflow once from the Actions tab.

Secrets are never shown in logs and are not visible to people viewing the public repo. Never commit the key file.

## Going live on remfood.com

`.github/workflows/deploy-prod.yml` publishes `site/` to the live site with the same secrets and SSH key. The `remfood.com` domain must belong to the same Dreamhost user as `dev.remfood.com`.

To publish what is on `main`:
```bash
git push origin main:production
```
You can also run it by hand: GitHub → Actions → "Deploy to remfood.com" → Run workflow.

The live deploy never deletes files on the server. If a page is removed from the repo, remove it from the server by hand.
