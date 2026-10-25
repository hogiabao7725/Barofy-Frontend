import React from "react";
import { Stack } from "expo-router";
import { View, Text } from "react-native";
import { BarofyNeonLogo } from "@/components/common/BarofyNeonLogo";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Stack.Screen options={{ title: "Barofy", headerShown: false }} />

      {/* ⚡ Original Neon Cart & Signature Drawing Logo */}
      <BarofyNeonLogo scale={0.95} />

      <Text className="mt-8 text-center text-xs uppercase tracking-widest text-text-secondary">
        Tap the logo above to replay animation
      </Text>
    </View>
  );
}
