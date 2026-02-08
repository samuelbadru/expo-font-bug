import { getLoadedFonts, isLoaded } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  const isFiraSansLoaded = isLoaded("FiraSans-MediumItalic");
  const isInterLoaded = isLoaded("Inter");

  console.log(getLoadedFonts());

  return (
    <View style={styles.container}>
      {isInterLoaded ? (
        <>
          <Text style={{ fontFamily: "Inter", fontWeight: "700" }}>
            Inter Bold
          </Text>
          <Text
            style={{
              fontFamily: "Inter",
              fontWeight: "700",
              fontStyle: "italic",
            }}
          >
            Inter Bold Italic
          </Text>
        </>
      ) : (
        <Text>Loading...</Text>
      )}

      {isFiraSansLoaded ? (
        <Text style={{ fontFamily: "FiraSans-MediumItalic" }}>
          Fira Sans Medium Italic
        </Text>
      ) : (
        <Text>Loading...</Text>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
