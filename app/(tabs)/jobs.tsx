import { Feather } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { useEffect, useRef, useState } from "react";
import { Alert, Animated, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function JobsScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [resumeName, setResumeName] = useState("No file selected");
  const [jobRole, setJobRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");

  const BASE_URL = "http://192.168.0.103:5000"; 

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);


const handleUpload = async () => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      const file = result.assets[0];
      
      setResumeName("Uploading...");

      const formData = new FormData();
      formData.append("resume", {
        uri: Platform.OS === "android" 
          ? file.uri 
          : file.uri.replace("file://", ""),
        name: `resume_${Date.now()}.pdf`, 
        type: "application/pdf",
      } as any);

      const response = await fetch(`${BASE_URL}/api/upload-resume`, {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
      });

      const data = await response.json();
      
      if (!response.ok || data.error) {
        setResumeName("No file selected");
        Alert.alert("Error", data.error || "Upload failed");
      } else {
        setResumeName(file.name ?? "resume.pdf");
        Alert.alert("Success", "Resume updated successfully");
      }
    }
  } catch (error) {
    setResumeName("No file selected");
    console.log("Upload error:", error);
    Alert.alert("Error", "Check your connection or file size.");
  }
};
  
  const generateJD = async () => {
    if (!jobRole) {
      Alert.alert("Error", "Please enter a target job role.");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/generate-jd`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: jobRole }),
      });

      const data = await response.json();
      if (!response.ok) {
        Alert.alert("Error", data.error || "Failed to generate JD");
        return;
      }
      setJobDescription(data.jd);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      Alert.alert("Error", "Could not connect to server.");
    }
  };

  
  const analyzeSkillGaps = async () => {
    if (!jobRole || !jobDescription) {
      Alert.alert("Error", "Enter job role and job description.");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/analyse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: jobRole,
          jobDescription: jobDescription,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        Alert.alert("Error", data.error || "Failed to analyse");
        return;
      }
      setResult(data.analysis);
      Alert.alert("Analysis Complete", "Check results below.");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      Alert.alert("Error", "Could not connect to server.");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Animated.ScrollView
        style={{ opacity: fadeAnim }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.breadcrumb}>Job Ready / Add Dream Jobs</Text>

        <View style={styles.headerRow}>
          <Feather name="arrow-left" size={22} />
          <Text style={styles.headerTitle}>Add Your Dream Job</Text>
        </View>

        <Text style={styles.subtitle}>Add your target jobs to view the required skills.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Upload Resume</Text>

          <View style={styles.row}>
            <TouchableOpacity style={styles.fileBtn} onPress={handleUpload}>
              <Feather name="file-text" size={16} />
              <Text style={styles.fileText} numberOfLines={1}>{resumeName}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.fileBtn} onPress={handleUpload}>
              <Feather name="upload" size={16} />
              <Text style={styles.fileText}>Update resume</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Target Job Role</Text>
          <View style={styles.inputBox}>
            <Feather name="briefcase" size={18} color="#666" />
            <TextInput
              placeholder="Backend Developer"
              style={styles.input}
              placeholderTextColor="#666"
              value={jobRole}
              onChangeText={setJobRole}
            />
          </View>

          <View style={styles.jdHeader}>
            <Text style={styles.label}>Job Description</Text>
            <TouchableOpacity style={styles.generateBtn} onPress={generateJD}>
              <Feather name="zap" size={14} />
              <Text style={styles.generateText}>Generate JD</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Paste the full job description here to analyse specific requirements"
            multiline
            style={styles.textArea}
            placeholderTextColor="#666"
            value={jobDescription}
            onChangeText={setJobDescription}
          />

          <TouchableOpacity style={styles.analyseBtn} onPress={analyzeSkillGaps}>
            <Feather name="zap" size={16} color="#fff" />
            <Text style={styles.analyseText}>Analyse Skill Gaps</Text>
          </TouchableOpacity>

          {result ? (
            <View style={styles.resultBox}>
              <Text style={styles.resultTitle}>Analysis Result:</Text>
              <Text style={styles.resultText}>{result}</Text>
            </View>
          ) : null}
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { padding: 16 },
  breadcrumb: { fontSize: 12, color: '#030916', marginBottom: 13, marginTop: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontSize: 20, fontWeight: '700' },
  subtitle: { color: '#040a15', marginTop: 6, marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 120 },
  label: { fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  fileBtn: {
    flex: 1, 
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#f9fafb',
  },
  fileText: { fontSize: 13, flexShrink: 1 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
    backgroundColor: '#f9fafb',
  },
  input: { flex: 1 },
  jdHeader: { marginTop: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f0f4ff',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    height: 170,
    textAlignVertical: 'top',
    marginTop: 6,
    backgroundColor: '#f9fafb',
  },
  analyseBtn: {
    backgroundColor: '#2563eb',
    marginTop: 18,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  analyseText: { color: '#fff', fontWeight: '700' },
  generateText: { fontSize: 13, fontWeight: '600' },
  resultBox: { marginTop: 20, padding: 14, backgroundColor: '#f1f5f9', borderRadius: 12 },
  resultTitle: { fontWeight: '700', marginBottom: 6 },
  resultText: { fontSize: 14, lineHeight: 20 },
});