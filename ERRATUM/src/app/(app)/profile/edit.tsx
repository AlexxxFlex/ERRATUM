import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import { Toast } from "@toast";
import { useProfile } from "@hooks/profile/useProfile";
import { useEditProfileForm } from "@hooks/profile/useEditProfileForm";
import { profileStyles as styles } from "@styles/profile.styles";

export default function EditProfile() {
  const { profile, isLoading: isProfileLoading } = useProfile();
  const { fields, setters, isLoading, toast, setToast, handleSubmit } =
    useEditProfileForm(profile);

  const { name, email, password, passwordConfirmation } = fields;
  const { setName, setEmail, setPassword, setPasswordConfirmation } = setters;

  if (isProfileLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollViewContent}
    >
      <TextInput
        placeholder="Nom"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Adresse e-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />

      <Text style={styles.sectionTitle}>Changer le mot de passe</Text>

      <TextInput
        placeholder="Nouveau mot de passe (optionnel)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TextInput
        placeholder="Confirmer le mot de passe"
        value={passwordConfirmation}
        onChangeText={setPasswordConfirmation}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? "Enregistrement..." : "Enregistrer"}
        </Text>
      </TouchableOpacity>

      <Toast
        message={toast?.message ?? ""}
        visible={!!toast}
        type={toast?.type}
        onHide={() => setToast(null)}
      />
    </ScrollView>
  );
}
