# Wheely Daunting

A framework-free static site. The `site` directory is the deployable site; the original supplied artwork remains in `starterFiles`.

## Preview

Open `site/index.html` in a browser, or serve the `site` directory with a local static server. No build or dependencies are required.

## Publish and deploy automatically

Cloudflare Pages offers a free tier. See the [current limits](https://developers.cloudflare.com/pages/platform/limits/) for details. Cloudflare now recommends Workers Static Assets for new static sites, but Pages remains an option.

The existing Git remote is `origin`, pointing to the GitHub repository. From this repository's directory, make the first commit and push the `main` branch:

```powershell
git add README.md site starterFiles
git commit -m "Initial site"
git push -u origin main
```

Git may ask you to authenticate with GitHub. Cloudflare needs at least one pushed branch before you can choose a production branch.

Then connect the repository:

1. In Cloudflare, go to **Workers & Pages**, create an application, choose the option to continue to **Pages**, and select **Import an existing Git repository**.
2. Connect GitHub, authorize the Cloudflare Pages integration, and select the `wheelydaunting` repository. Limit repository access to this repository if offered.
3. Select `main` as the production branch. Leave the root directory at the repository root, set the build command to `exit 0`, and set the build output directory to `site`.
4. Save and deploy. Confirm that the deployment succeeds and open its `pages.dev` address.
5. To use your domain, add it under the Pages project's **Custom domains** and follow Cloudflare's DNS instructions.

After setup, commit and push changes to `main` to deploy them automatically:

```powershell
git add site
git commit -m "Update site"
git push
```

Add any other files you intentionally changed as needed. Pushes to other branches may create publicly accessible preview deployments; see [preview deployment access](https://developers.cloudflare.com/pages/configuration/preview-deployments/#customize-preview-deployments-access).

See Cloudflare's [static HTML deployment guide](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) and [custom domains guide](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## Editing

Edit the HTML files in `site` to update the pages. The journal is currently an empty landing page, not a publishing system: future posts will need pages and links added manually, or a suitable static-site generator or CMS can be introduced later. Add channel links and contact details once available.

Atkinson Hyperlegible is self-hosted in `site/assets`; its Open Font License is included alongside it. The site aims for WCAG AAA, but conformance requires a full audit, including manual assistive-technology testing and checking any future content. In particular, future videos will require appropriate captions and other accessible alternatives.
