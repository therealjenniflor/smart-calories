import { View, Text, Pressable } from "react-native";
import { supabase } from "../../lib/supabase";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white gap-4">
      <Text className="text-xl font-bold text-gray-900">Home — Phase 2+</Text>
      <Pressable
        className="bg-red-500 rounded-xl px-6 py-3"
        onPress={() => supabase.auth.signOut()}
      >
        <Text className="text-white font-medium">Sign Out</Text>
      </Pressable>
    </View>
  );
}
