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

export default function SignUpScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signUp, loading: emailLoading, error: emailError, message } = useEmailAuth();
  const { signInWithGoogle, loading: googleLoading } = useGoogleAuth();
  const { signInWithApple, loading: appleLoading } = useAppleAuth();

  const loading = emailLoading || googleLoading || appleLoading;

  async function handleSignUp() {
    if (!email || !password) return;
    await signUp(email, password);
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
          {/* Back */}
          <Pressable onPress={() => router.back()} className="mb-6">
            <Text className="text-gray-500 text-base">← Back</Text>
          </Pressable>

          <Text className="text-2xl font-bold text-gray-900 mb-2">
            Create your account
          </Text>
          <Text className="text-gray-500 mb-8">
            Start hitting your nutrition goals today.
          </Text>

          {/* Email / Password */}
          <View className="gap-3 mb-4">
            <TextInput
              className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
              placeholder="Email"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              keyboardType="email-address"
              value={message ? "" : email}
              onChangeText={setEmail}
              editable={!message}
            />
            <TextInput
              className="border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
              placeholder="Password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={message ? "" : password}
              onChangeText={setPassword}
              editable={!message}
            />
          </View>

          {emailError ? (
            <Text className="text-red-500 text-sm mb-4">{emailError}</Text>
          ) : null}

          {message ? (
            <View className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
              <Text className="text-green-700 text-sm text-center">{message}</Text>
            </View>
          ) : null}

          <Pressable
            className="bg-green-500 rounded-2xl py-4 items-center mb-6 active:opacity-80 disabled:opacity-50"
            onPress={handleSignUp}
            disabled={loading || !!message}
          >
            <Text className="text-white text-base font-semibold">
              {emailLoading ? "Creating account..." : "Create account"}
            </Text>
          </Pressable>

          {/* Divider */}
          <View className="flex-row items-center gap-3 mb-6">
            <View className="flex-1 h-px bg-gray-200" />
            <Text className="text-gray-400 text-sm">or continue with</Text>
            <View className="flex-1 h-px bg-gray-200" />
          </View>

          {/* Social Auth */}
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
            onPress={() => router.push("/(auth)/sign-in")}
          >
            <Text className="text-gray-500">
              Already have an account?{" "}
              <Text className="text-green-500 font-medium">Sign in</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
