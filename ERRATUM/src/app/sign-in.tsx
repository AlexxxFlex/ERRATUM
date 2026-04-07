import { router } from "expo-router";
import { TextInput, TouchableOpacity, Text, View } from "react-native";

import { Toast } from "@toast";
import { useSignInForm } from "@hooks/auth/useSignInForm";
import { authStyles } from "@/src/styles/auth.styles";

export default function SignIn() {
  const { fields, setters, errorMessage, setErrorMessage, handleSignIn } =
    useSignInForm();
  const { email, password } = fields;
  const { setEmail, setPassword } = setters;

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Connexion</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={authStyles.input}
      />

      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={authStyles.input}
      />

      <TouchableOpacity style={authStyles.button} onPress={handleSignIn}>
        <Text style={authStyles.buttonText}>Se connecter</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={authStyles.link}
        onPress={() => router.replace("/sign-up" as any)}
      >
        <Text style={authStyles.linkText}>Pas encore de compte ? S'inscrire</Text>
      </TouchableOpacity>

      <Toast
        message={errorMessage ?? ""}
        visible={!!errorMessage}
        type="error"
        onHide={() => setErrorMessage(null)}
      />
    </View>
  );
}
