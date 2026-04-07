import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";

import { Toast } from "@toast";
import { useJoinSession } from "@hooks/session/useJoinSession";
import { scanStyles as styles } from "@styles/scan.styles";

export default function ScanSession() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const { isLoading, scanned, toast, setToast, handleScan } = useJoinSession();

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={{ color: "#111827", fontSize: 16, textAlign: "center" }}>
          L'accès à la caméra est requis pour scanner un QR code.
        </Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>Autoriser l'accès</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={
          scanned || isLoading
            ? undefined
            : ({ data }) =>
                handleScan(data, (joined) =>
                  router.replace(`/session/${joined.id}` as any),
                )
        }
      />

      {isLoading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" />
        </View>
      )}

      <Toast
        message={toast?.message ?? ""}
        visible={!!toast}
        type={toast?.type}
        onHide={() => setToast(null)}
      />
    </View>
  );
}
