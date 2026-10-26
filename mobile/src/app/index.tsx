import React from "react";
import { View } from "react-native";
import { BarofyNeonLogo } from "@/components/common/BarofyNeonLogo";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      {/* Signature Logo */}
      <BarofyNeonLogo loop={true} loopInterval={7000} />
    </View>
  );
}
