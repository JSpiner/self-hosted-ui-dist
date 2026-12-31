# Using @jspiner/self-hosted-ui

Rules for coding agents (and people) building screens with this design system. Follow them so every project looks and behaves the same.

## Setup

Install from the release repository by version tag (the package is not on the npm registry):

```sh
npm install github:JSpiner/self-hosted-ui-dist#v0.1.0
```

```tsx
import '@jspiner/self-hosted-ui/styles.css'; // once, at the app entry
import { Button, ToastProvider } from '@jspiner/self-hosted-ui';
```

Wrap the app in `<ToastProvider>` if anything calls `useToast()`. Requires React 19.

## Hard rules

1. Never hard-code a colour, font size, spacing, radius, shadow or duration. Use a `--shu-*` CSS variable.
2. Use semantic colours (`--shu-color-label-*`, `-background-*`, `-fill-*`, `-line-*`, `-primary-*`, `-status-*`), not palette steps (`--shu-color-blue-500`). Palette steps are only for charts.
3. Use an existing component before writing a new one. Do not restyle a component's internals; pass `className` for layout only (margin, width, grid placement).
4. Every control needs an accessible name. Wrap inputs in `<Field label="…">`; give `aria-label` to `IconButton`, `Slider`, `ProgressBar`, `Carousel`, `SegmentedControl`, `RadioGroup` and unlabelled inputs.
5. One `fill` `primary` `Button` per screen. Other actions are `variant="weak"` or `TextButton`.
6. Do not add a dark-mode branch. Tokens change with the theme; if something looks wrong in dark mode, the wrong token was used.
7. Animate only `transform` and `opacity`, with `--shu-duration-*` / `--shu-easing-*` or a `--shu-spring-{name}` + `--shu-spring-{name}-duration` pair. Respect `prefers-reduced-motion`.
8. UI copy is Korean in 해요체 ("저장했어요"). Button labels name the action ("삭제", not "확인").

## Tokens

| Need                                       | Variable                                                                                |
| ------------------------------------------ | --------------------------------------------------------------------------------------- |
| Text                                       | `--shu-color-label-{strong,normal,neutral,alternative,assistive,disable}`               |
| Page / section / raised / floating surface | `--shu-color-background-{normal,alternative,elevated,floating}`                         |
| Control fill                               | `--shu-color-fill-{alternative,normal,strong}`                                          |
| Border, divider                            | `--shu-color-line-{alternative,normal,strong}`                                          |
| Brand                                      | `--shu-color-primary-{normal,hover,pressed,label,subtle,subtle-label}`                  |
| Status                                     | `--shu-color-status-{positive,cautionary,negative,info}` (+ `-subtle`)                  |
| Category colour                            | `--shu-color-accent-{blue,red,orange,yellow,green,teal,purple}-{foreground,background}` |
| Type                                       | `--shu-typo-{t1…t7}-size` / `-line-height`; prefer `<Text level="t5">`                  |
| Weight                                     | `--shu-font-weight-{regular,medium,semibold,bold}`                                      |
| Space                                      | `--shu-space-{0,2,4,6,8,10,12,16,20,24,32,40,48,64}`                                    |
| Radius                                     | `--shu-radius-{xs,sm,md,lg,xl,2xl,full}`                                                |
| Shadow                                     | `--shu-shadow-{sm,md,lg,xl}`                                                            |
| Layer                                      | `--shu-z-{base,raised,overlay,modal,toast}`                                             |

Type roles: t1 key number, t2 screen title, t3–t4 section title, t5 body, t6 secondary, t7 caption.
Spacing roles: 4–8 inside a group, 12–16 between related items, 20 screen side padding, 24 card padding, 32+ between sections.

`import { breakpoints, cssVar, palette } from '@jspiner/self-hosted-ui/tokens'` gives the same values in JS. Breakpoints: sm 480, md 768, lg 1280, xl 1600.

## Which component

| Situation                                        | Use                                                     |
| ------------------------------------------------ | ------------------------------------------------------- |
| Main action                                      | `Button`                                                |
| Light inline action                              | `TextButton`                                            |
| Icon-only action                                 | `IconButton` (+ `Tooltip`)                              |
| Main action pinned to the bottom                 | `BottomCTA` with `Button size="xl"`                     |
| Several actions behind one button                | `Menu`                                                  |
| On/off applied immediately                       | `Switch`                                                |
| Agreement or multi-select in a form              | `Checkbox`                                              |
| One of 2–5, all visible                          | `RadioGroup` + `Radio`                                  |
| One of 2–5 that changes the view at once         | `SegmentedControl`                                      |
| One of 6+                                        | `Select`                                                |
| Number in a range                                | `Slider`                                                |
| Text entry                                       | `Field` + `TextInput` / `TextArea`                      |
| Switch between views                             | `Tabs`                                                  |
| Focused task on a wide screen                    | `Modal`                                                 |
| The same on mobile                               | `BottomSheet`                                           |
| Yes/no before something happens                  | `ConfirmDialog` (`tone="danger"` for destructive)       |
| Must-acknowledge notice                          | `AlertDialog`                                           |
| Result of an action                              | `useToast().show(…)`                                    |
| Extra detail next to a button                    | `Popover`                                               |
| Loading with known layout / unknown / measurable | `Skeleton` / `Spinner` / `ProgressBar`                  |
| Waiting on a pressed button                      | `<Button loading>` (never `disabled` for this)          |
| Status or category label                         | `Badge`                                                 |
| Changing amount                                  | `AnimatedNumber`                                        |
| Screen top bar / section title / list row        | `TopBar` / `SectionHeader` / `ListRow`                  |
| Separator                                        | `Divider` (`variant="section"` between screen sections) |
| Tabular data                                     | `Table` with native `thead`/`tbody`/`tr`/`th`/`td`      |
| Swipeable cards                                  | `Carousel`                                              |
| Expand/collapse                                  | `Collapse`                                              |
| Reveal on scroll (landing pages only)            | `Reveal`                                                |

## API notes

- Compound components: `Modal`, `BottomSheet`, `Popover`, `Menu`, `Tabs` are objects with `Root`, `Trigger`, `Content`, etc. `Trigger` and `Close` render a plain button; style it with `render={<Button />}`.

  ```tsx
  <Modal.Root>
    <Modal.Trigger render={<Button />}>열기</Modal.Trigger>
    <Modal.Content title="제목" footer={<Modal.Close render={<Button />}>확인</Modal.Close>}>
      내용
    </Modal.Content>
  </Modal.Root>
  ```

- `Modal.Content`, `BottomSheet.Content` require `title`.
- `Field` passes `id`, `disabled`, `required`, invalid state and the message link to the control inside it. `error` set means invalid.
- `Select` and `SegmentedControl` take `items={[{ value, label }]}` and `value` / `defaultValue` / `onValueChange`.
- Theme: `applyTheme('light' | 'dark' | 'system')` for the whole page; `<ThemeProvider theme>` for a subtree (portalled overlays follow the page theme).
- Brand colour per project: override the `--shu-color-primary-*` and `--shu-color-focus-ring` variables for both themes after importing `styles.css`.

## Screen skeleton (mobile)

```tsx
<TopBar title="설정" leading={<IconButton aria-label="뒤로"><BackIcon /></IconButton>} />
<SectionHeader title="계정" />
<ListRow title="프로필" onClick={openProfile} />
<ListRow title="알림" trailing={<Switch aria-label="알림" />} />
<Divider variant="section" />
<SectionHeader title="정보" />
<ListRow title="버전" trailing="1.0.0" />
<BottomCTA><Button size="xl">저장</Button></BottomCTA>
```

`ListRow`, `SectionHeader` and `BottomCTA` already include the 20px side padding. Do not wrap them in another padded container.
