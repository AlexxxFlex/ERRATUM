import { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";

import { toastStyles } from "@styles/toast.styles";

interface ToastProps {
  message: string;
  visible: boolean;
  type?: "success" | "error";
  onHide: () => void;
}

export function Toast({
  message,
  visible,
  type = "success",
  onHide,
}: ToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const onHideRef = useRef(onHide);

  useEffect(() => {
    onHideRef.current = onHide;
  });

  useEffect(() => {
    if (!visible) return;

    opacity.setValue(0);
    const animation = Animated.sequence([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.delay(1600),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]);

    animation.start(({ finished }) => {
      if (finished) onHideRef.current();
    });

    return () => animation.stop();
  }, [visible, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[toastStyles.container, toastStyles[type], { opacity }]}
    >
      <Text style={toastStyles.text}>{message}</Text>
    </Animated.View>
  );
}
