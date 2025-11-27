import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity } from "react-native";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    login: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });

    // live validation
    setErrors({ ...errors, [field]: value.trim() === "" ? "Required field" : null });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Required field";
    if (!form.lastName.trim()) newErrors.lastName = "Required field";
    if (!form.login.trim()) newErrors.login = "Required field";

    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    setSubmitted(form);
  };

  const isDisabled = Object.values(form).some((value) => value.trim() === "");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Your Account</Text>

      {["name", "lastName", "login"].map((field) => (
        <View key={field} style={styles.inputGroup}>
          <TextInput
            style={[styles.input, errors[field] && { borderColor: "red" }]}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChangeText={(text) => handleChange(field, text)}
          />
          {errors[field] && <Text style={styles.error}>{errors[field]}</Text>}
        </View>
      ))}

      {/* Password Inputs */}
      <View style={styles.inputGroup}>
        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, errors.password && { borderColor: "red" }]}
            placeholder="Password"
            secureTextEntry={!showPass}
            value={form.password}
            onChangeText={(text) => handleChange("password", text)}
          />
          <TouchableOpacity onPress={() => setShowPass(!showPass)}>
            <Text style={styles.toggle}>{showPass ? "Hide" : "Show"}</Text>
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <TextInput
          style={[styles.input, errors.confirmPassword && { borderColor: "red" }]}
          placeholder="Confirm Password"
          secureTextEntry={!showPass}
          value={form.confirmPassword}
          onChangeText={(text) => handleChange("confirmPassword", text)}
        />
        {errors.confirmPassword && <Text style={styles.error}>{errors.confirmPassword}</Text>}
      </View>

      <Button title="Register" onPress={handleSubmit} disabled={isDisabled} />

      {submitted && (
        <View style={styles.resultBox}>
          <Text style={styles.success}>Registration Successful 🎉</Text>
          <Text>Name: {submitted.name}</Text>
          <Text>Last Name: {submitted.lastName}</Text>
          <Text>Login: {submitted.login}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggle: {
    marginLeft: 10,
    color: "#007AFF",
    fontWeight: "600",
  },
  error: {
    color: "red",
    fontSize: 12,
    marginTop: 3,
  },
  resultBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  success: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 16,
    color: "green",
  },
});
