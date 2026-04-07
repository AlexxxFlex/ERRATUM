import { StyleSheet } from "react-native";

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: "#dbdbdb",
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#dbdbdb",
  },
  scrollViewContent: {
    padding: 24,
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
    padding: 16,
    gap: 4,
  },
  label: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6b7280",
    textTransform: "uppercase",
  },
  button: {
    backgroundColor: "#000000",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#000000",
  },
  secondaryButtonText: {
    color: "#6b7280",
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
    padding: 14,
  },
  historyItem: {
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#000000",
    padding: 16,
    gap: 4,
  },
  historyItemTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  historyItemMeta: {
    fontSize: 12,
    color: "#6b7280",
  },
  separator: {
    height: 8,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  statRowLast: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  statValue: {
    fontSize: 14,
    fontWeight: "700",
  },
  playerCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  winnerBadge: {
    backgroundColor: "#000000",
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
  },
  winnerBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  emptyText: {
    color: "#6b7280",
    textAlign: "center",
    paddingVertical: 32,
  },
});
