# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Room dashboard

Open **Preview the room dashboard** from either auth screen, or visit `/dashboard`. The preview link loads a clearly marked six-person sample only when there are no rooms. Opening `/dashboard` directly with no rooms offers **Create your first room** and **Explore the sample dashboard**. Sample loading is idempotent and never replaces existing rooms or records.

The dashboard supports room switching, previous/next month selection, contribution entry, planned next-month budgets, category and weekly spending charts, member contribution status, recent expenses/contributions, planned bills, and links to the existing room screens. It uses a bottom navigation dock and a two-column layout on wider displays. Animations respect reduced-motion settings.

Room contributions are stored separately from person-to-person payments in `src/store/dashboardStore.ts`. The dashboard balance is **contributions collected minus recorded expenses** for the selected room and month. Pending contributions come from the recorded expense allocations, with each transaction's rounding remainder preserved. This collection view does not silently credit a direct purchase or a peer payment as money received by the room. Direct-purchase settlements remain available separately.

The next-month figure is an estimate: **max(0, planned budget minus selected month's room balance) divided by current member count**, rounded up to a minor unit. Individual settlement adjustments are separate. Planned bills are estimates and do not count as spending until an actual expense is entered. Their sample entries are not automatically reconciled against actual expenses.

The sample contains ₹52,960 in expenses and ₹54,000 in contributions, producing a ₹1,040 room balance. No account is created by opening the preview. Data remains in memory and resets on restart; backend services, persistence, approval workflows, and automated reminders are not connected.

Screen: `src/features/dashboard/DashboardScreen.tsx`. Pure financial selectors: `src/features/dashboard/calculations.ts`. Zod schemas: `src/features/dashboard/schemas.ts`. Shared dashboard visuals: `src/components/dashboard/`.

## Splash and sign-up

Web development loads route modules synchronously so the splash-to-auth transition does not depend on a second route-bundle fetch. Production web builds keep async route splitting. This is configured by `expo-router`'s `asyncRoutes.web: "production"` option in `app.json`. After changing it, stop and restart Metro with `npx expo start --clear`, then fully reload the browser.

Run `npx expo start` and open the app in Expo Go or a development build. The root layout plays the splash once on every fresh app launch or browser reload, including when the browser opens at `/auth/signup`. Once the splash finishes, `/` redirects to `/auth/signup`; direct links to other screens continue to their requested page. Navigating between screens during the same session does not replay the splash. The animation waits for fonts to load and for client mounting, keeping the server and initial browser render consistent.

The new identity uses warm ivory, burnt orange, Outfit headings, and DM Sans body text. Fonts are bundled locally through the Google Fonts packages; only six selected weights are imported. The four-part mark represents individual rooms sharing one space.

The splash runs for 4.5 seconds: an orange split-panel opening reveals the expense tiles, which gather toward the central mark. The wordmark appears letter by letter, followed by the tagline, then the screen fades into sign-up. Reanimated updates transforms and opacity without frame-by-frame React renders. Reduced-motion mode shows the finished composition and shortens the sequence to about 0.7 seconds. Timers and animations are cancelled when the screen unmounts. Timing lives in `src/components/splash/useSplashTimeline.ts`.

Reusable visuals live in `src/components/brand`, `src/components/splash`, and `src/components/auth`. The screen implementations are `src/features/splash/SplashScreen.tsx` and `src/features/auth/SignupScreen.tsx`. Shared colors and font names live in `src/constants/colors.ts` and `src/constants/typography.ts`.

Sign-up validates name, email, and password using the existing Zod schema, focuses the first invalid field, supports password visibility, and clears the password after valid submission. The matching login screen at `/auth/login` validates credentials, supports password visibility and keyboard navigation, and links to password reset. Login and sign-up reuse the brand header, inputs, illustration, and button; switching between them replaces the route to avoid stacking duplicate auth screens. Authentication is not connected yet; valid input displays a preview notice rather than creating a fake account or session. Login is implemented in `src/features/auth/LoginScreen.tsx`.

The native launch background matches the animated splash. Native launch configuration changes require a new app build; Expo Go displays its own launch experience. Check the final animation, safe areas, and keyboard behavior on Android and iOS before release.

## Splitwise starter structure

All application code lives in `src/`:

- `app/`: Expo Router screens for auth, rooms, room sections, and profile.
- `components/`: shared buttons, inputs, cards, empty states, and screen containers.
- `features/`: screen implementations grouped by auth, rooms, members, expenses, payments, settlement, and reports.
- `store/`: typed Zustand auth, room, and expense stores; the expense store also records payments.
- `types/`: domain types inferred from Zod schemas.
- `lib/`: Zod validation, currency formatting/parsing, equal splits, balances, and suggested settlements.
- `constants/`: supported categories, currencies, and app defaults.

Start with **Explore rooms locally**, create a room, add members, then add expenses or record payments. Reports and settlement suggestions update from the stores. Data is held in memory and resets on restart; persistence and an API are not configured.

Auth screens validate with Zod but do not authenticate, register accounts, or send reset emails. Connect your auth service and call `useAuthStore.getState().setUser(user)` with its validated user response. Passwords are never saved in Zustand.

Money is stored in integer minor units (paise/cents). All supported currencies use two decimal places. Expense entry splits equally among current room members, preserving any remainder. Existing splits stay unchanged when a member is added. Positive balances receive money; negative balances owe money. Recorded payments update those balances.

Use Node.js 22.13 or newer for Expo SDK 58. Verify changes with:

```bash
npm run lint
npm run typecheck
```

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
#   s p l i t w i s e - f r o n t e n d - m o b i l e  
 