# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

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
