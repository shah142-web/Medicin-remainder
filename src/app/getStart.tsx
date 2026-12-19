import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  useWindowDimensions,
} from "react-native";
import { Stack, useRouter } from "expo-router";

export default function Onboarding() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Skip 
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.replace("/Login")}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Original Illustration */}
      <View style={[styles.imageBox, { height: height * 0.44 }]}>
        <Image
          source={{uri:"https://t4.ftcdn.net/jpg/22/04/31/91/240_F_2204319186_gnbCfMRXVAJ76aaeCauMjYtvmEq8grCJ.jpg"}}
          style={{ width: width, height: "100%" }}
          resizeMode="stretch"
        />
      </View>

      {/* Text */}
      <View style={styles.content}>
        <Text style={styles.heading}>Get Notified</Text>

        <Text style={styles.subtitle}>
          Forgetful? Not anymore.
        </Text>

        <Text style={styles.description}>
          <Text style={styles.blue}>MediPlan</Text>
          {" "}notifies you when it's{"\n"}
          time to take medicine.
        </Text>
      </View>

      {/* Dots */}
      <View style={styles.dots}>
        <View style={styles.activeDot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      {/* Next */}
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => router.push("/Home")}
      >
        <View style={styles.buttonContent}>
          <Text style={styles.nextText}>Next</Text>

          <View style={styles.arrowCircle}>
            <Text style={styles.arrow}>→</Text>
          </View>
        </View>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5F1FF",
  },

  top: {
    height: "7%",
    alignItems: "flex-end",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  skip: {
    color: "#075BCB",
    fontSize: 21,
    fontWeight: "500",
  },

  imageBox: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    alignItems: "center",
    paddingHorizontal: 10,
    marginTop: 8,
  },

  heading: {
    fontSize: 44,
    fontWeight: "900",
    color: "#071D49",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 22,
    color: "#38577E",
    marginTop: 18,
    fontWeight: "500",
  },

  description: {
    fontSize: 19,
    color: "#31577E",
    lineHeight: 30,
    textAlign: "center",
    marginTop: 12,
  },

  blue: {
    color: "#0864D8",
    fontWeight: "800",
  },

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 13,
    marginTop: 35,
  },

  activeDot: {
    width: 40,
    height: 12,
    borderRadius: 20,
    backgroundColor: "#0875E9",
  },

  dot: {
    width: 12,
    height: 12,
    borderRadius: 20,
    backgroundColor: "#A9C9EA",
  },

  nextButton: {
    height: 95,
    marginHorizontal: 40,
    marginTop: "auto",
    marginBottom: 40,
    borderRadius: 35,
    backgroundColor: "#0757E8",
    justifyContent: "center",
    elevation: 8,
  },

  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 18,
  },

  nextText: {
    fontSize: 27,
    color: "#FFFFFF",
    fontWeight: "800",
  },

  arrowCircle: {
    width: 48,
    height: 48,
    borderRadius: 30,
    backgroundColor: "#1769F0",
    justifyContent: "center",
    alignItems: "center",
  },

  arrow: {
    color: "#FFFFFF",
    fontSize: 30,
  },
});
