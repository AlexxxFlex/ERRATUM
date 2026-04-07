import { StyleSheet } from "react-native";

export const sessionStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: "#dbdbdb",
  },
  sessionHeader: {
    padding: 14,
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
  },
  sessionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000000",
  },
  sessionPlayerCount: {
    fontSize: 16,
  },
  sessionMeta: {
    color: "#6b7280",
    fontSize: 12,
  },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 16,
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
  },
  playerActions: {
    flexDirection: "row",
    gap: 8,
    marginLeft: "auto",
  },
  qrWrapper: {
    alignItems: "center",
    gap: 8,
    padding: 14,
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
  },
  button: {
    backgroundColor: "#000000",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#000000",
  },
  secondaryButtonText: {
    color: "#6b7280",
    fontWeight: "700",
  },
});
