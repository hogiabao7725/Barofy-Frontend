import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-4">
      <Stack.Screen options={{ title: "Oops!" }} />
      <Text className="text-xl font-bold text-text-primary">This screen does not exist.</Text>
      <Link href="/" className="mt-4 pt-4">
        <Text className="text-base font-semibold text-primary">Go to home screen!</Text>
      </Link>
    </View>
  );
}
