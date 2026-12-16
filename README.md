# FSE Toolbox v0.2.0

## What's new
- Accent colour changed to **#48B25F** (green) in light/dark themes and application icon.
- Home > Converters > seven separate working converters: Pressure, Temperature, Length, Volume, Mass, Flow Rate, Torque.
- Existing navy header, offline support, searchable home categories, theme preference, and update checks retained.

## Upgrade GitHub Pages
1. Extract this ZIP file.
2. In your **FSE-Toolbox** repository, upload the seven extracted files to the **root** of the `main` branch, replacing the existing files of the same names. Do not upload the ZIP as the website.
3. Commit the changes. GitHub Pages (main / root) should redeploy automatically.
4. On iPhone, reconnect to the internet, open the app, use **Settings > Check for updates**, and choose **Restart to update** when prompted. If the old version persists, close/reopen the app and refresh the Safari page.
5. Check Settings shows **v0.2.0** and test offline after a successful online load.

## Engineering notes
- Pressure conversions retain the same gauge/absolute basis; they do not convert between gauge and absolute.
- Flow-rate conversions are for volumetric units only at equivalent reference conditions, not normal/standard gas flow versus actual flow.
- US and UK gallons are distinct; torque uses force units (lbf), not mass (lb).
- Results are rounded for display. This prototype is not a certified engineering instrument.

## Hosting and updates
A private GitHub repository does not automatically mean its published Pages site is private. Do not upload confidential information. Updates are detected while the app is online; installation can require an app restart. If hosting origin changes, local settings do not automatically migrate.
