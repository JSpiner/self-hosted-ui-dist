# self-hosted-ui

A React design system for building several projects with one consistent look: design tokens, light and dark themes, and components.

- Package: `@jspiner/self-hosted-ui`, released to [self-hosted-ui-dist](https://github.com/JSpiner/self-hosted-ui-dist)
- Docs: https://jspiner.github.io/self-hosted-ui/ (Storybook, source in `apps/docs`, deployed by the Docs workflow on every push to `main`)

## Use it in a project

The package is not on the npm registry. It is released to a GitHub repository, [self-hosted-ui-dist](https://github.com/JSpiner/self-hosted-ui-dist), and installed from a version tag:

```sh
npm install github:JSpiner/self-hosted-ui-dist#v1.1.0
# or: bun add github:JSpiner/self-hosted-ui-dist#v1.1.0
```

It installs under its own name, `@jspiner/self-hosted-ui`, so imports look the same as for any package. To upgrade, install again with the new tag.

```tsx
import '@jspiner/self-hosted-ui/styles.css';
import { Button } from '@jspiner/self-hosted-ui';

export function App() {
  return <Button onClick={() => alert('saved')}>저장</Button>;
}
```

The stylesheet is imported once, at the app entry. The font is not bundled: load [Pretendard](https://github.com/orioncactus/pretendard) yourself, or the system font is used.

### Components

| Area     | Components                                                                                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Actions  | `Button`, `TextButton`, `IconButton`, `BottomCTA`, `Menu`                                                                  |
| Forms    | `Field`, `FieldGroup`, `TextInput`, `TextArea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `SegmentedControl`, `Slider` |
| Overlays | `Modal`, `BottomSheet`, `AlertDialog`, `ConfirmDialog`, `Popover`, `Tooltip`, `useToast`                                   |
| Display  | `Text`, `Badge`, `Card`, `Divider`, `Table`, `Skeleton`, `Spinner`, `ProgressBar`                                          |
| Layout   | `TopBar`, `SectionHeader`, `ListRow`, `Tabs`                                                                               |
| Motion   | `AnimatedNumber`, `Collapse`, `Reveal`, `Carousel`                                                                         |

Requires React 19. Overlays and a few controls are built on [Base UI](https://base-ui.com) for keyboard and screen-reader behaviour.

Usage guides (principles, colour, typography, layout, motion, accessibility, choosing a component) are in the Storybook under **Guides**, in Korean. `AGENTS.md`, shipped in the package, is a condensed version for coding agents: point your project's agent instructions at `node_modules/@jspiner/self-hosted-ui/AGENTS.md`.

### Theme

The theme follows the operating system by default. To pin it:

```ts
import { applyTheme } from '@jspiner/self-hosted-ui';

applyTheme('dark'); // 'light' | 'dark' | 'system'
```

`<ThemeProvider theme="dark">` themes only a subtree.

### Tokens

Every token is a CSS variable prefixed with `--shu-`, and is also exported as data:

```ts
import { breakpoints, cssVar, palette } from '@jspiner/self-hosted-ui/tokens';

const style = { color: cssVar('color-label-normal'), padding: cssVar('space-16') };
```

| Group           | Variables                                                                                          | Notes                      |
| --------------- | -------------------------------------------------------------------------------------------------- | -------------------------- |
| Palette         | `--shu-color-{grey,blue,red,orange,yellow,green,teal,purple}-{50…900}`, `--shu-color-grey-alpha-*` | Changes per theme          |
| Semantic colour | `--shu-color-{label,background,fill,line,primary,brand,status,accent,inverse,static}-*`            | Use these in components    |
| Type            | `--shu-typo-{t1…t7,st1…st11}-{size,line-height}`, `--shu-font-weight-*`                            |                            |
| Space           | `--shu-space-{0,2,4,6,8,10,12,16,20,24,32,40,48,64}`                                               | Named by px, valued in rem |
| Radius          | `--shu-radius-{xs,sm,md,lg,xl,2xl,full}`                                                           |                            |
| Shadow          | `--shu-shadow-{xs,sm,md,lg,xl}`                                                                    | Changes per theme          |
| Motion          | `--shu-duration-*`, `--shu-easing-*`                                                               | Named by role              |
| Layer           | `--shu-z-{base,raised,overlay,modal,toast}`                                                        |                            |

Use semantic colours, not palette steps, in app code. That is what keeps dark mode correct without per-screen work.
