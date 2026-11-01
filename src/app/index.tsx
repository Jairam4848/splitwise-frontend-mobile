import { Redirect } from "expo-router";

export default function Index() {
  // The root layout finishes the launch animation before mounting this route.
  return <Redirect href="/auth/signup" />;
}
