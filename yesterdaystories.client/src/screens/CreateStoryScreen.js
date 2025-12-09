import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Image
} from "react-native";

export default function CreateStoryScreen({ navigation }) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [tagText, setTagText] = useState("");
    const [tags, setTags] = useState([]);

    const addTag = () => {
        if (tagText.trim() === "") return;
        setTags([...tags, tagText.trim()]);
        setTagText("");
    };

    return (
        <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 60 }}>
            <View style={styles.container}>
                <View style={styles.topNav}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.icon}>←</Text>
                    </TouchableOpacity>

                    <Image source={require("../../assets/logo.png")} style={styles.logo} />

                    <TouchableOpacity onPress={() => alert("Saved (demo)")}>
                        <Text style={styles.icon}>💾</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Story Details</Text>

                    <Text style={styles.label}>Title</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter story title"
                        value={title}
                        onChangeText={setTitle}
                    />

                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={[styles.input, styles.textarea]}
                        placeholder="Enter your story description..."
                        value={desc}
                        onChangeText={setDesc}
                        multiline
                    />
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Photos</Text>
                    <TouchableOpacity style={styles.uploadBox} onPress={() => alert("Add media (demo)")}>
                        <Text style={styles.cameraIcon}>📷</Text>
                        <Text style={{ color: "#666" }}>Tap to add video and images</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Location</Text>
                    <TouchableOpacity style={styles.locationBtn} onPress={() => alert("Add location (demo)")}>
                        <Text style={styles.locationIcon}>📍</Text>
                        <Text>Add Location</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Tags</Text>

                    <View style={styles.tagRow}>
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            placeholder="Add a tag"
                            value={tagText}
                            onChangeText={setTagText}
                        />

                        <TouchableOpacity style={styles.addTagBtn} onPress={addTag}>
                            <Text style={{ color: "#fff" }}>Add</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.tagList}>
                        {tags.map((t, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setTags(tags.filter(tag => tag !== t))}
                            >
                                <Text style={styles.tag}>{t}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={{ alignItems: "flex-end", marginTop: 10 }}>
                    <TouchableOpacity style={styles.uploadBtn} onPress={() => alert("Story uploaded (demo)")}>
                        <Text style={{ color: "white" }}>Upload Story</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    body: { backgroundColor: "#141414" },
    container: {
        width: "92%",
        alignSelf: "center",
        backgroundColor: "#f3efea",
        padding: 18,
        marginTop: 20,
        borderRadius: 18,
    },
    topNav: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    icon: { fontSize: 26 },
    logo: { width: 50, height: 50, resizeMode: "contain" },
    card: {
        backgroundColor: "#fff",
        padding: 18,
        borderRadius: 15,
        marginTop: 12,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 4,
    },
    cardTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
    label: { marginTop: 10, fontSize: 12, color: "#444" },
    input: {
        width: "100%",
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 10,
        marginTop: 6,
        fontSize: 14,
    },
    textarea: { height: 95, textAlignVertical: "top" },
    uploadBox: {
        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: "#bfbfbf",
        borderRadius: 12,
        paddingVertical: 30,
        alignItems: "center",
    },
    cameraIcon: { fontSize: 30, marginBottom: 5 },
    locationBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f6f2ec",
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#dcd2c7",
        marginTop: 10,
    },
    locationIcon: { fontSize: 18, marginRight: 8 },
    tagRow: { flexDirection: "row", marginTop: 10 },
    addTagBtn: {
        marginLeft: 10,
        backgroundColor: "#3e5d87",
        paddingHorizontal: 16,
        justifyContent: "center",
        borderRadius: 8,
    },
    tagList: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
    tag: {
        backgroundColor: "#ececec",
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
        marginRight: 6,
        marginBottom: 6,
        fontSize: 12,
    },
    uploadBtn: {
        backgroundColor: "#3e5d87",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginTop: 20,
    },
});