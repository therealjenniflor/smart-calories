/// <reference types="nativewind/types" />

// Patch className onto the local react-native types in this monorepo workspace.
// NativeWind augments the root node_modules/react-native, but the mobile app
// has its own local copy. This re-applies the augmentation for tsc.
import "react-native";

declare module "react-native" {
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  interface TextInputProps {
    className?: string;
  }
  interface TouchableOpacityProps {
    className?: string;
  }
  interface PressableProps {
    className?: string;
  }
  interface ScrollViewProps {
    contentContainerClassName?: string;
  }
  interface KeyboardAvoidingViewProps {
    className?: string;
  }
}
