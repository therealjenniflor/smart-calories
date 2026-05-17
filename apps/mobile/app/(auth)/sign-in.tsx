import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEmailAuth, useGoogleAuth, useAppleAuth } from "../../hooks/useAuth";

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signIn, loading: emailLoading, error: emailError } = useEmailAuth();
  const { signInWithGoogle, loading: googleLoading } = useGoogleAuth();
  const { signInWithApple, loading: appleLoading } = useAppleAuth();

  const loading = emailLoading || googleLoading || appleLoading;

  async function handleSignIn() {
    if (!email || !password) return;
    await signIn(email, password);
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-grow px-6 py-8"
          keyboardShouldPersistTaps="handled"
        >
          <Pressable onPress={() => router.back()} className="mb-6">
            <Text className="text-gray-500 text-base">← Back</Text>
          </Pressable>

          <Text className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back
          </Text>
          <Text className="text-gray-500 mb-8">Sign in to your account.</Text>

          <View className="gap-3 mb-4">
            <TextInput
              className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
              placeholder="Email"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
              placeholder="Password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {emailError ? (
            <Text className="text-red-500 text-sm mb-4">{emailError}</Text>
          ) : null}

          <Pressable
            className="bg-green-500 rounded-2xl py-4 items-center mb-6 active:opacity-80 disabled:opacity-50"
            onPress={handleSignIn}
            disabled={loading}
          >
            <Text className="text-white text-base font-semibold">
              {emailLoading ? "Signing in..." : "Sign in"}
            </Text>
          </Pressable>

          <View className="flex-row items-center gap-3 mb-6">
            <View className="flex-1 h-px bg-gray-200" />
            <Text className="text-gray-400 text-sm">or continue with</Text>
            <View className="flex-1 h-px bg-gray-200" />
          </View>

          <View className="gap-3">
            <Pressable
              className="border border-gray-200 rounded-2xl py-4 items-center active:opacity-80"
              onPress={signInWithGoogle}
              disabled={loading}
            >
              <Text className="text-gray-700 text-base font-medium">
                Continue with Google
              </Text>
            </Pressable>

            <Pressable
              className="bg-black rounded-2xl py-4 items-center active:opacity-80"
              onPress={signInWithApple}
              disabled={loading}
            >
              <Text className="text-white text-base font-medium">
                Continue with Apple
              </Text>
            </Pressable>
          </View>

          <Pressable
            className="mt-8 items-center"
            onPress={() => router.push("/(auth)/sign-up")}
          >
            <Text className="text-gray-500">
              Don't have an account?{" "}
              <Text className="text-green-500 font-medium">Sign up</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
