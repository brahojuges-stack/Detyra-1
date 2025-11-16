import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [surprise, setSurprise] = useState(false);

  const addName = () => {
    setGreeting(`Hello, my name is ${name}!`);
    setSurprise(false);
  };

  const showSurprise = () => {
    if (name.trim().length === 0) return;
    setSurprise(true);
  };

  return (
    <View style={[styles.container, surprise && styles.surpriseBackground]}>
      {surprise ? (
        <Text style={styles.surpriseText}>
           {name}, Urime ju keni fituar llotarine!!! 
        </Text>
      ) : (
        <View style={styles.box}>
          <TextInput
            placeholder="Enter your name here"
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholderTextColor="#aaa"
          />

          <TouchableOpacity style={styles.button} onPress={addName}>
            <Text style={styles.buttonText}>ADD NAME</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.surpriseButton} onPress={showSurprise}>
            <Text style={styles.surpriseButtonText}>SURPRISE</Text>
          </TouchableOpacity>

          {greeting !== "" && (
            <View style={styles.greetingBox}>
              <Text style={styles.greetingText}>{greeting}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  box: {
    width: "90%",
    alignItems: "center"
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#b0c4de",
    backgroundColor: "white",
    marginBottom: 12,
    fontSize: 16
  },
  button: {
    backgroundColor: "#4A90E2",
    width: "100%",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16
  },
  surpriseButton: {
    backgroundColor: "#ff7f50",
    width: "100%",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20
  },
  surpriseButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16
  },
  greetingBox: {
    backgroundColor: "#b2ebf2",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    width: "100%",
    alignItems: "center"
  },
  greetingText: {
    color: "#00796b",
    fontSize: 16,
    fontWeight: "500"
  },
  surpriseBackground: {
    backgroundColor: "#ffdd59"
  },
  surpriseText: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    paddingHorizontal: 20,
    color: "#d35400"
  }
});
