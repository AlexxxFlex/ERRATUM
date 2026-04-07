import { router } from "expo-router";
import { TextInput, TouchableOpacity, Text, View } from "react-native";

import { Toast } from "@toast";
import { useSignUpForm } from "@hooks/auth/useSignUpForm";
import { authStyles } from "@styles/auth.styles";

export default function SignUp() {
  const { fields, setters, errorMessage, setErrorMessage, handleSignUp } =
    useSignUpForm();
  const { name, email, password, passwordConfirmation } = fields;
  const { setName, setEmail, setPassword, setPasswordConfirmation } = setters;

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Inscription</Text>

      <TextInput
        placeholder="Nom d'utilisateur"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
        style={authStyles.input}
      />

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

      <TextInput
        placeholder="Confirmer le mot de passe"
        value={passwordConfirmation}
        onChangeText={setPasswordConfirmation}
        secureTextEntry
        style={authStyles.input}
      />

      <TouchableOpacity style={authStyles.button} onPress={handleSignUp}>
        <Text style={authStyles.buttonText}>S'inscrire</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={authStyles.link}
        onPress={() => router.replace("/sign-in" as any)}
      >
        <Text style={authStyles.linkText}>Déjà un compte ? Se connecter</Text>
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
