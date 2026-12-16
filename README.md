# FSE Toolbox v0.4.0 - Browser-editable modular edition

Each converter now lives in its own JavaScript module under `tools/`:

- `pressure.js`, `temperature.js`, `length.js`, `volume.js`, `mass.js`, `flow.js`, `torque.js`.
- `registry.js` imports each module and exports the `tools` array.
- `_template.js` is a starting template, not automatically registered.

## Add a new unit converter in github.dev

1. Open your repository on GitHub and press the `.` key to open github.dev in your browser. No desktop installation needed.
2. In `tools/`, create a file such as `speed.js` using `_template.js` as a guide:

```js
export default {
  id: 'speed',
  title: 'Speed',
  category: 'General Converters',
  description: 'm/s and km/h',
  units: { 'm/s': 1, 'km/h': 1/3.6 },
  defaults: ['m/s', 'km/h'],
  note: 'Conversion assumes both quantities are speeds.'
};
```

3. In `tools/registry.js`, add `import speed from './speed.js';` and append `speed` to the exported `tools` array.
4. In `sw.js`, add `'./tools/speed.js'` to `FILES` and change `CACHE` to a new version name (for example `fse-v0.4.1`). This is essential for offline availability.
5. Update the version text in `index.html` and commit your changes using Source Control. Check the GitHub Pages site before relying on the new converter.

This template is for **unit converters** with a common base unit. Complex calculators with several input fields will require their own interface and calculation component; do not force complex physics into a unit-factor table.

## Publish this update

Extract the ZIP. Upload all files and the **tools** folder to the repository root, preserving folder names. GitHub's browser editor can also create these files one at a time. Commit the changes. GitHub Pages will redeploy. Reopen the installed iPhone app online and use Settings > Check for updates; restart if prompted. Confirm v0.4.0 in Settings.

## Notes

- The existing Hybrid interface, `#48B25F` green default, Appearance Settings, and General / Component Specific menus are retained.
- mbar·L/s is a separate throughput calculation requiring absolute reference pressure, not a direct volumetric unit.
- Each new JavaScript module must be added to both the registry and the service worker cache list.
- GitHub Pages remains public when hosted from a public repository. Do not include confidential workplace information.
- Calculations are prototypes and should be independently verified for safety-critical engineering use.
