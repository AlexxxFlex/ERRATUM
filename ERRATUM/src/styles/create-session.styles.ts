import { StyleSheet } from "react-native";

export const createSessionStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    backgroundColor: "#dbdbdb",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
    padding: 14,
  },
  button: {
    width: "100%",
    backgroundColor: "#000000",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
