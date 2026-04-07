import { StyleSheet } from "react-native";

export const scanStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#dbdbdb" },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 24,
  },
  permissionButton: {
    backgroundColor: "#000000",
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  permissionButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  camera: { flex: 1 },
  loader: { position: "absolute", top: "50%", alignSelf: "center" },
});
