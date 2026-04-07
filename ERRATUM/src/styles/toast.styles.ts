import { StyleSheet } from "react-native";

export const toastStyles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    flex: 1,
    padding: 14,
    backgroundColor: "#dbdbdb",
    alignItems: "center",
  },
  success: {
    backgroundColor: "#000000",
  },
  error: {
    backgroundColor: "#ff0000",
  },
  text: {
    color: "#fff",
    fontWeight: "700",
  },
});
