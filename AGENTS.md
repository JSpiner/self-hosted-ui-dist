# Using @jspiner/self-hosted-ui

Rules for coding agents (and people) building screens with this design system. Follow them so every project looks and behaves the same.

## Setup

Install from the release repository by version tag (the package is not on the npm registry):

```sh
npm install github:JSpiner/self-hosted-ui-dist#v1.1.0
```

```tsx
import '@jspiner/self-hosted-ui/styles.css'; // once, at the app entry
import { Button, ToastProvider } from '@jspiner/self-hosted-ui';
```

Wrap the app in `<ToastProvider>` if anything calls `useToast()`. When a tab bar or a bottom action is fixed to the bottom of the screen, set `--shu-toast-offset` on `:root` to its height plus a gap so toasts appear above it. Requires React 19.

## Hard rules

1. Never hard-code a colour, font size, spacing, radius, shadow or duration. Use a `--shu-*` CSS variable.
2. Use semantic colours (`--shu-color-label-*`, `-background-*`, `-fill-*`, `-line-*`, `-primary-*`, `-status-*`), not palette steps (`--shu-color-blue-500`). Palette steps are only for charts.
3. Use an existing component before writing a new one. Do not restyle a component's internals; pass `className` for layout only (margin, width, grid placement).
4. Every control needs an accessible name. Wrap inputs in `<Field label="…">` and sets of radios, checkboxes, a switch or a slider in `<FieldGroup label="…">`; give `aria-label` to `IconButton`, a `Slider` outside a `FieldGroup`, `ProgressBar`, `Carousel`, `SegmentedControl`, `RadioGroup` and unlabelled inputs.
5. One `fill` `Button` per screen. It is ink-coloured. The second action next to it is `variant="outline"`; several low-key actions in a row are `variant="weak"` or `TextButton`.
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
| Main action (ink)                          | `--shu-color-primary-{normal,label,subtle,subtle-label}`                                |
| The project's one hue                      | `--shu-color-brand-{normal,strong,subtle,label}`                                        |
| Status                                     | `--shu-color-status-{positive,cautionary,negative,info}` (+ `-subtle`)                  |
| Category colour                            | `--shu-color-accent-{blue,red,orange,yellow,green,teal,purple}-{foreground,background}` |
| Type                                       | `--shu-typo-{t1…t7}-size` / `-line-height`; prefer `<Text level="t5">`                  |
| Weight                                     | `--shu-font-weight-{regular,medium,semibold,bold}`                                      |
| Space                                      | `--shu-space-{0,2,4,6,8,10,12,16,20,24,32,40,48,64}`                                    |
| Radius                                     | `--shu-radius-{xs,sm,md,lg,xl,2xl,full}`                                                |
| Shadow                                     | `--shu-shadow-{xs,sm,md,lg,xl}`                                                         |
| Layer                                      | `--shu-z-{base,raised,overlay,modal,toast}`                                             |

Type sizes: t1 28, t2 24, t3 20, t4 18, t5 16, t6 14, t7 12 (px).
Type roles on desktop: t3 `semibold` screen title, t6 `semibold` name of a group, t6 body and controls, `st10` (13px) secondary text, t7 table header and caption. Figures are t3 `semibold` at most. Weights are `regular`, `medium` and `semibold`; do not use `bold`. On mobile: t2 or t3 screen title, t4 section title, t5 body, t6 secondary, t7 caption. Never larger than the role says.
Spacing roles: 2–8 inside a group (8 between a group's name and its box), 12–16 inside a box, 24 between groups, 32 desktop page padding, 20 mobile side padding.

`import { breakpoints, cssVar, palette } from '@jspiner/self-hosted-ui/tokens'` gives the same values in JS. Breakpoints: sm 480, md 768, lg 1280, xl 1600.

## The look

Screens are for long daily use, so the frame stays quiet and the content carries the page.

- Surfaces. `body` is `--shu-color-background-normal`. A sidebar is `--shu-color-background-alternative` with one `line-alternative` border. Static surfaces have no shadow; `--shu-shadow-md` and up are only for things that float (menu, popover, modal, toast).
- Grouping. A `Card` is a hairline box (12px radius) holding one list, one form or one object. Its name goes above it in t6 `semibold`. Never a card around one number or one sentence, and never a card inside a card; divide inside with hairlines.
- Type. 14px body. Hierarchy comes from label colour first (`label-strong` for names and titles, `label-normal` for body, `label-alternative` for ids and secondary text), then from one step of weight.
- Controls. `md` is 32px with an 8px radius and is the desktop default. `sm` (28px) goes inside rows. `lg` (44px) is for touch screens and `Button size="xl"` (52px) for `BottomCTA`. Nothing is pill shaped except `Switch`, `ProgressBar` and avatars.
- Colour. `primary` is ink (near-black in light, near-white in dark) and fills the one main button. The current nav item and a selected row use a neutral fill (`fill-normal`, `fill-alternative`). Each project owns one hue, `--shu-color-brand-*`, used only for small marks: `ProgressBar color="brand"`, a dot for something new. Other colour is status.
- Tables. Rows are 40px and one line. Header cells are 12px grey text with no band. Columns people look up (ids, dates) are `label-alternative`; the column people read is `label-strong` `medium`. A state column is `<Badge dot color="…">`, which renders a dot and a word.
- Filters above a list are `<Tabs.List variant="chip">` (only the current chip has a fill) with a 32px search `TextInput` on the same row.
- Figures. If a screen needs summary numbers, put at most four in one ruled strip, each linking to the list behind it. No separate card per number.
- Width. Lists and tables use the full window. Cap forms and prose at about 400px.

Desktop page skeleton:

```tsx
<header>…</header>                              {/* t3 semibold title, one grey line under it, actions on the right */}
<Tabs.List variant="chip">…</Tabs.List>         {/* filters, with the search field on the same row */}
<section>
  <h2>…</h2>                                    {/* t6 semibold, 8px above the box */}
  <Card padding="none">
    <Table interactive>…</Table>
  </Card>
</section>
```

## Which component

| Situation                                                          | Use                                                      |
| ------------------------------------------------------------------ | -------------------------------------------------------- |
| Main action                                                        | `Button`                                                 |
| Light inline action                                                | `TextButton`                                             |
| Icon-only action                                                   | `IconButton` (+ `Tooltip`)                               |
| Main action pinned to the bottom                                   | `BottomCTA` with `Button size="xl"`                      |
| Several actions behind one button                                  | `Menu`                                                   |
| On/off applied immediately                                         | `Switch`                                                 |
| Agreement or multi-select in a form                                | `Checkbox`                                               |
| One of 2–5, all visible                                            | `RadioGroup` + `Radio`                                   |
| One of 2–5 that changes the view at once                           | `SegmentedControl`                                       |
| One of 6+                                                          | `Select`                                                 |
| Number in a range                                                  | `Slider`                                                 |
| Text entry                                                         | `Field` + `TextInput` / `TextArea`                       |
| Label, help and error for radios, checkboxes, a switch or a slider | `FieldGroup`                                             |
| One of several inside a menu (assignee, sort)                      | `Menu.RadioGroup` + `Menu.RadioItem`                     |
| Undo after an action                                               | `useToast().show({ title, action: { label, onClick } })` |
| Switch between views                                               | `Tabs`                                                   |
| Focused task on a wide screen                                      | `Modal`                                                  |
| The same on mobile                                                 | `BottomSheet`                                            |
| Yes/no before something happens                                    | `ConfirmDialog` (`tone="danger"` for destructive)        |
| Must-acknowledge notice                                            | `AlertDialog`                                            |
| Result of an action                                                | `useToast().show(…)`                                     |
| Extra detail next to a button                                      | `Popover`                                                |
| Loading with known layout / unknown / measurable                   | `Skeleton` / `Spinner` / `ProgressBar`                   |
| Waiting on a pressed button                                        | `<Button loading>` (never `disabled` for this)           |
| Status or category label                                           | `Badge`                                                  |
| Changing amount                                                    | `AnimatedNumber`                                         |
| Screen top bar / section title / list row                          | `TopBar` / `SectionHeader` / `ListRow`                   |
| Separator                                                          | `Divider` (`variant="section"` between screen sections)  |
| Tabular data                                                       | `Table` with native `thead`/`tbody`/`tr`/`th`/`td`       |
| A box holding one list, form or object                             | `Card` (`padding="none"` around a `Table`)               |
| Swipeable cards                                                    | `Carousel`                                               |
| Expand/collapse                                                    | `Collapse`                                               |
| Reveal on scroll (landing pages only)                              | `Reveal`                                                 |

## When nothing fits

Build it in the project with tokens only. Do not restyle a library component's internals to get there.

Then check whether it belongs in this package. Recommend a pull request to https://github.com/JSpiner/self-hosted-ui when all four hold: it is needed by two projects (or three screens of one, and clearly by another); its name and props need no business vocabulary; it cannot be made from existing components plus layout CSS, because it carries behaviour such as keyboard handling, focus or motion; and its shape has settled on a real screen. After the release, replace the project's copy with the package's.

Keep page shells, business-aware compositions (an order status label), thin wrappers (a `Card` with a heading) and one-screen pieces in the project. A missing size, variant or token on an existing component is also a pull request, unless only one project would use it. Full criteria: `CONTRIBUTING.md` in the repository.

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
- `FieldGroup` takes the same `label`, `description`, `error` and `required` and names everything inside it as one group. A `Slider` inside it needs no `aria-label`.
- Touch screens: `size="lg"` on `TextInput`, `Select`, `TextArea`, `Checkbox`, `RadioGroup`, `Switch`, `SegmentedControl` and `Button`. Toolbars and table headers: `size="sm"` on `TextInput`, `Select`, `Button`, `IconButton`.
- `Select` and `SegmentedControl` take `items={[{ value, label }]}` and `value` / `defaultValue` / `onValueChange`.
- Theme: `applyTheme('light' | 'dark' | 'system')` for the whole page; `<ThemeProvider theme>` for a subtree (portalled overlays follow the page theme).
- The project's hue: after importing `styles.css`, set `--shu-color-brand-normal`, `-strong`, `-subtle` on `:root, [data-theme]` (point them at palette steps such as `var(--shu-color-orange-500)` and they adapt to dark). Override `--shu-color-primary-*` only if buttons must be coloured too.
- `Table interactive` adds row hover; `aria-selected` on a `tr` gives it a neutral fill; `density="compact"` makes rows 32px. `Card padding` is `none`, `md` (12/16) or `lg` (20). `Badge dot`, `Tabs.List variant="chip"`, `ProgressBar color`.

## Do not produce a generic-looking screen

Generated UI looks generated because every undecided spot gets the most common value. Before adding any element, answer: what stops working if this is removed? If the answer is "it looks empty", leave it out.

Decide first, then build: the screen's purpose, its single most important action, and the real content. Use the samples in the source repository as the reference for how screens are composed: `apps/admin` (back office with a sidebar), `apps/mobile` (phone app with a tab bar), `apps/inbox` (three-pane tool), `apps/apply` (multi-step form). After building, do a second pass that only removes things.

Never:

- Gradients, glows, glassmorphism, gradient text, neon on dark. The brand hue is the flat `--shu-color-brand-normal`.
- Emoji as icons, bullets or decoration, in UI or in copy. Sparkle icons. An arrow on a button that does not navigate.
- A card around a single sentence, number or button, or a card inside a card. Shadows on cards. A tinted page background with white cards on it.
- A row of large number tiles. Pill-shaped buttons or inputs. Titles above 20px or in `bold`.
- Border, shadow and background tint together on one surface. Pick one way to separate it.
- A coloured strip on the edge of a card. Colour is for real state only.
- A tinted or filled `Badge` on every row. A state column uses `Badge dot`; tinted badges mark exceptions. No status dot or "live" indicator without a state behind it.
- Eyebrow labels above headings, decorative numbering (`01`, `02`), centred body text, monospace outside code.
- Helper text that repeats the label. Keep a description only for what the user cannot guess (a size limit, what the value is used for).
- Greeting banners, KPI cards nobody asked for, tabs/filters/buttons that do nothing, features that were not requested.
- A modal opened from a modal.
- Scroll-triggered reveals in product screens, bouncing or looping decoration. Motion only shows where something came from or that a state changed.
- Invented statistics, testimonials, logos or "verified" marks presented as real.

Always:

- One thing is most important on the screen and looks it (position, label colour, then weight). Everything else is one or two steps quieter.
- Spacing shows grouping: 2–8 inside a group, 12–16 inside a box, 24 between groups. Not one value everywhere.
- Inner radius = outer radius minus the gap between them. Outer padding of a surface is at least its inner gap.
- Build all five states of a data screen: loading (a `Skeleton` shaped like the content), empty (why, and what to do next), sparse, overflowing (long names, 1000 rows), error (what failed, how to retry, next to where it happened).
- Sample data that looks real and uneven: names of different lengths, amounts like 12,340원 and 0원, old and new dates, one very long item.
- Put the number a decision depends on next to the button that makes the decision.
- Make the whole row clickable instead of a small "view" link at the end; use a `Menu` when a row has several actions.

Copy (Korean, 해요체):

- Buttons name what happens: "삭제", "초대하기", "주문 취소". Not "확인", "예", "시작하기".
- Cut words that change nothing when removed: 성공적으로, 현재, 총, 간편하게, 다양한. "저장했어요", not "성공적으로 저장되었습니다".
- No slogans, exclamation marks, greetings or praise ("멋져요!", "시작해 볼까요!"). No buzzwords (강력한, 혁신적인, 스마트한, 원활한). No "A가 아니라 B" constructions, no triplets of adjectives, no em-dashes.
- A sentence that would still make sense on a competitor's screen says nothing. Write what this screen does, with its real numbers.
- Errors say what is wrong and what to do, without blaming: "이메일 형식이 아니에요". Empty states say why and what next. Confirm dialogs: the title asks, the description states the consequence, the button is the action's name.
- Numbers as digits with units: "주문 3건", "12,000원".
- Never leave build-time wording in the UI ("샘플 데이터", "클라이언트에서 처리됩니다").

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
