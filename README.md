# scratch-editor: The Scratch Editor Monorepo

If you'd like to use Scratch, please visit the [Scratch website](https://scratch.mit.edu/). You can build your own
Scratch project by pressing "Create" on that website or by visiting <https://scratch.mit.edu/projects/editor/>.

This is a source code repository for the packages that make up the Scratch editor and a few additional support
packages. Use this if you'd like to learn about how the Scratch editor works or to contribute to its development.

## What this fork adds

This fork is a personal build of the Scratch editor, rebranded as **Pounce**. It is deployed to GitHub Pages by
`.github/workflows/pages.yml`.

### Dark mode

A sun/moon button in the menu bar switches the whole editor between light and dark themes. The choice is stored in
`localStorage` and is applied before the first paint, so reloading does not flash white. With no stored choice the
editor follows the operating system's color scheme preference.

The themes are driven by CSS custom properties defined in `packages/scratch-gui/src/css/colors.css`, so a single
`data-theme="dark"` attribute on `<html>` retints every component. Values that scratch-blocks publishes inline are
overridden in `packages/scratch-gui/src/css/theme.css`.

### Rebrand

The Scratch cat logo, favicon, page titles and menu bar wording are replaced with the Pounce name and paw mark, so
the deployed build does not use Scratch's trademarks. The name and logo files live in
`packages/scratch-gui/src/components/menu-bar` and `packages/scratch-gui/static/favicon.ico`.

### Utilities extension

A new built-in extension, `utilities`, adds a teal block category for everyday helpers:

- `current [date / time / weekday / month / day / year / hour / minute / second / timestamp]`
- `random number from [a] to [b]`, `random item from [list]`, `random id`
- `number of items in [list]`, `item [n] of [list]`, `shuffle [list]`
- `[text] in [UPPERCASE / lowercase / Title Case]`, `replace [x] with [y] in [text]`
- `word count of [text]`, `round [number] to [n] decimal places`

The VM implementation lives in `packages/scratch-vm/src/extensions/scratch3_utilities` with unit tests in
`packages/scratch-vm/test/unit/extension_utilities.js`, and the extension library entry is in
`packages/scratch-gui/src/lib/libraries/extensions`.

### Keyboard shortcuts sheet

A **Shortcuts** item in the menu bar (or pressing `?` outside a text field) opens a sheet listing the block-area
and editor-wide shortcuts. The component is in `packages/scratch-gui/src/components/menu-bar/shortcuts-button.jsx`.

## Live build

<https://prothe92.github.io/scratch-editor/>

## What's in this repository?

The `packages` directory in this repository contains:

- `scratch-blocks` provides the block palette and the code area where you drag blocks to build scripts. It's built on
  [Blockly](https://github.com/RaspberryPiFoundation/blockly).
- `scratch-gui` provides the buttons, menus, and other elements that you interact with when creating and editing a
  project. It's also the "glue" that brings most of the other modules together at runtime.
- `scratch-media-lib-scripts` builds (or rebuilds) media libraries for the editor.
- `scratch-paint` provides a way to draw vector (SVG) or bitmap (PNG) images for costumes and backdrops.
- `scratch-render` draws backdrops, sprites, and clones on the stage.
- `scratch-storage` helps load project assets like images and sounds. It also provides `ScratchFetch`, a customized
  wrapper around `fetch`.
- `scratch-svg-renderer` processes SVG (vector) images for use with Scratch projects.
- `scratch-vm` is the virtual machine that runs Scratch projects.
- `task-herder` manages queues of tasks with throttling and concurrency limits.

_Please add to this list as more packages are migrated to the monorepo._

Each package has its own `README.md` file with more information about that package.

## Licensing

Most of this repository is licensed under the [GNU Affero General Public License v3.0](LICENSE) (`AGPL-3.0-only`).
`packages/scratch-blocks` is licensed under the [Apache License 2.0](packages/scratch-blocks/LICENSE) (`Apache-2.0`).

Each package's `license` field in its `package.json` and the `LICENSE` file beside it say which license applies to
that package. The license texts live in `LICENSES/`, named by SPDX identifier, and `npm run update-legal` copies the
right one into each package (and the repository root) based on its `license` field. CI checks that they match.

## Monorepo migration

### What's going on?

We're migrating the Scratch editor packages into this monorepo. This will allow us to manage all the packages that
make up the Scratch editor in one place, making  it easier to manage dependencies and make changes that affect
multiple packages.

### Why are there only a few packages in this repo?

We're migrating packages in stages. The current plan, which is subject to change, has us migrating repositories in
four batches. We plan to complete the migration within 2025.

### What will happen to the existing repositories?

The existing repositories will be archived and made read-only. Those repositories contain valuable work and
information, including but not limited to issues and pull requests. We plan to keep that information available for
reference, and to selectively migrate it to this new repository.

## Thank you

Scratch would not be what it is today without help from the global community of Scratchers and open-source
contributors. Thank you for your contributions and support. _[Scratch on!](https://scratch.mit.edu/projects/65347738/fullscreen/)_

## Donate

We provide [Scratch](https://scratch.mit.edu) free of charge, and want to keep it that way! Please consider making a
[donation](https://www.scratchfoundation.org/donate) to support our continued engineering, design, community, and
resource development efforts. Donations of any size are appreciated. Thank you!
