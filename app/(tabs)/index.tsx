import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { authClient } from "@/lib/auth-client";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function Index() {
  const { data: session, isPending } = authClient.useSession();
  const handleLogout = async () => {
    const result = await authClient.signOut();
    if (!result.error) {
      console.log("Successfully logged out");
    } else {
      console.error("Error logging out:", result.error);
    }
  };
  if (isPending) {
    return (
      <View style={styles.container}>
        <Text style={styles.headerText}>Loading...</Text>
      </View>
    );
  }
  // const user = session.user;
  return (
    <>
      <Button title="Logout" onPress={handleLogout} />
      {/* <Button title="Login with Facebook" onPress={handleLoginFacebook} /> */}
      {/* {user ? (
        <>
          <Text style={styles.jsonHeader}>
            User Profile Data (JSON Stringified):
          </Text>
          <View style={styles.jsonBox}>
            <Text style={styles.jsonText}>{JSON.stringify(user, null, 2)}</Text>
          </View>
        </>
      ) : (
        ""
      )} */}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },
  headerText: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#333",
  },
  // --- Logged In Styles ---
  loggedInView: {
    width: "100%",
    alignItems: "center",
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#e6ffe6", // Light green background
  },
  statusText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#006400", // Dark green text
  },
  jsonHeader: {
    fontSize: 16,
    fontWeight: "500",
    marginTop: 15,
    marginBottom: 5,
    color: "#555",
  },
  jsonBox: {
    backgroundColor: "#000000",
    padding: 10,
    borderRadius: 5,
    width: "100%",
    maxHeight: 300,
  },
  jsonText: {
    color: "#00ff00", // Green terminal-like text
    fontFamily: "monospace", // Use a monospace font if available
    fontSize: 12,
  },
});
