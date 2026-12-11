# Buymall Supermarket Privacy and Account Deletion Pages

Lightweight, responsive privacy policy, account deletion, and terms of service pages built with plain HTML, CSS, and vanilla JavaScript. No dependencies, build tools, server, analytics, or tracking scripts are required.

The public account deletion page is `delete-account.html`. Once deployed, its URL can be provided as Buymall's external account deletion URL. It explains how customers can submit a request; it does not delete accounts automatically.

The terms page is `terms-of-service.html` and is linked from the other site pages.

## Run locally

Open `index.html` in a browser. The page loads its styles and script from relative paths, so the same files can be hosted at a domain root or in a subdirectory.

## Deploy to Cloudflare Pages

### Direct Upload

1. Sign in to the Cloudflare dashboard and open **Workers & Pages**.
2. Select **Create application** → **Pages** → **Upload assets** (Direct Upload).
3. Give the project a name and upload the project files, preserving the `css/` and `js/` folders.
4. Deploy. No build command is needed; the project root is the output directory.
5. To use a custom domain, open the Pages project **Custom domains** settings and follow the prompts.

### Git integration

1. Push this project folder to a Git provider supported by Cloudflare Pages.
2. In Cloudflare, select **Workers & Pages** → **Create application** → **Pages** → **Connect to Git** and choose the repository.
3. Set the framework preset to **None**. Leave the build command empty and set the build output directory to `/` (the repository root).
4. Save and deploy. Cloudflare Pages will publish `index.html` and the adjacent asset folders directly.

## Before publishing

- Replace `[INSERT OFFICIAL SUPPORT EMAIL]`, `[INSERT OFFICIAL WEBSITE URL]`, and `[INSERT OFFICIAL CUSTOMER SUPPORT NUMBER]` in `index.html`.
- Replace `[INSERT OFFICIAL SUPPORT EMAIL]` in `delete-account.html` and set that official address as the `mailto:` recipient on the email link. Its subject is prefilled as requested.
- Update the canonical URL in the `<link rel="canonical">` tag to the final privacy-policy URL.
- Update the canonical URL in `delete-account.html` to the final account deletion page URL.
- Update the canonical URL in `terms-of-service.html` to the final terms page URL.
- Update the clearly marked main website URL placeholders in the header and footer. Those links currently point to the contact section rather than an invented URL.
- Review the privacy policy with your organization or legal adviser before publication.
- Review the Terms of Service with your organization or legal adviser before publication.
