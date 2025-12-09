import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    StyleSheet,
    ScrollView
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function ProfileSettingsScreen({ navigation }) {
    const [profilePic, setProfilePic] = useState("https://via.placeholder.com/70");
    const [showCardForm, setShowCardForm] = useState(false);
    const [paymentList, setPaymentList] = useState([]);

    const [cardName, setCardName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [cardExpiry, setCardExpiry] = useState("");
    const [cardCVV, setCardCVV] = useState("");

    const pickProfileImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            alert("Permission required to pick an image.");
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setProfilePic(result.assets[0].uri);
        }
    };

    const saveCard = () => {
        if (!cardName || !cardNumber || !cardExpiry) {
            alert("Please fill all fields");
            return;
        }

        const masked = "•••• " + cardNumber.slice(-4);
        const newCard = { id: Date.now(), masked, cardName, cardExpiry };
        setPaymentList([...paymentList, newCard]);

        setCardName("");
        setCardNumber("");
        setCardExpiry("");
        setCardCVV("");
        setShowCardForm(false);
    };

    const deleteCard = (id) => setPaymentList(paymentList.filter(c => c.id !== id));

    return (
        <ScrollView style={{ flex: 1, backgroundColor: "#121212" }}>
            <View style={styles.container}>
                <View style={styles.topNav}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.icon}>←</Text>
                    </TouchableOpacity>

                    <Image source={require("../../assets/logo.png")} style={{ width: 50, height: 50 }} />

                    <TouchableOpacity onPress={() => alert("Saved (demo)")}>
                        <Text style={styles.saveBtn}>💾</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.card}>
                    <Text style={styles.title}>Profile Information</Text>
                    <Text style={styles.subtitle}>Manage your personal information</Text>

                    <TouchableOpacity style={styles.profilePicBtn} onPress={pickProfileImage}>
                        <Image source={{ uri: profilePic }} style={styles.profileImg} />
                    </TouchableOpacity>

                    <Text style={styles.memberLabel}>Member since September 2025</Text>

                    <Text style={styles.label}>Name</Text>
                    <TextInput style={styles.input} placeholder="User Name" />

                    <Text style={styles.label}>Email</Text>
                    <TextInput style={styles.input} placeholder="username@example.com" />

                    <Text style={styles.label}>Bio</Text>
                    <TextInput style={styles.input} placeholder="I love travel." />
                </View>

                <View style={styles.card}>
                    <Text style={styles.title}>Payment Methods</Text>
                    <Text style={styles.subtitle}>Manage your payment options</Text>

                    {paymentList.map(item => (
                        <View key={item.id} style={styles.paymentBox}>
                            <View>
                                <Text style={{ fontWeight: "bold" }}>{item.masked}</Text>
                                <Text style={styles.cardSmall}>{item.cardName}</Text>
                                <Text style={styles.cardSmall}>Expires {item.cardExpiry}</Text>
                            </View>
                            <TouchableOpacity onPress={() => deleteCard(item.id)}>
                                <Text style={styles.deleteBtn}>🗑</Text>
                            </TouchableOpacity>
                        </View>
                    ))}

                    <TouchableOpacity style={styles.addPaymentBtn} onPress={() => setShowCardForm(!showCardForm)}>
                        <Text style={{ textAlign: "center" }}>+ Add Payment Method</Text>
                    </TouchableOpacity>

                    {showCardForm && (
                        <View style={styles.paymentForm}>
                            <Text style={styles.label}>Cardholder Name</Text>
                            <TextInput style={styles.inputLarge} value={cardName} onChangeText={setCardName} placeholder="John Doe" />

                            <Text style={styles.label}>Card Number</Text>
                            <TextInput style={styles.inputLarge} value={cardNumber} onChangeText={setCardNumber} placeholder="1234 5678 9012 3456" maxLength={19} />

                            <Text style={styles.label}>Expiry Date</Text>
                            <TextInput style={styles.inputLarge} value={cardExpiry} onChangeText={setCardExpiry} placeholder="MM/YY" />

                            <Text style={styles.label}>CVV</Text>
                            <TextInput style={styles.inputLarge} value={cardCVV} onChangeText={setCardCVV} placeholder="123" maxLength={4} />

                            <TouchableOpacity style={styles.saveCardBtn} onPress={saveCard}>
                                <Text style={{ color: "white", textAlign: "center" }}>Save Card</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <View style={styles.card}>
                    <Text style={styles.title}>Account Actions</Text>
                    <Text style={styles.subtitle}>Manage your account</Text>

                    <TouchableOpacity style={styles.whiteBtn}>
                        <Text style={{ textAlign: "center" }}>Sign Out</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.deleteAccountBtn}>
                        <Text style={{ textAlign: "center", color: "white" }}>Delete Account</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { width: "92%", alignSelf: "center", paddingVertical: 20 },
    topNav: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
    icon: { color: "white", fontSize: 26 },
    saveBtn: { color: "white", fontSize: 24 },
    card: { backgroundColor: "white", padding: 18, borderRadius: 15, marginTop: 18 },
    title: { fontSize: 18, marginBottom: 6 },
    subtitle: { fontSize: 12, color: "#555", marginBottom: 6 },
    profilePicBtn: { width: 70, height: 70, borderRadius: 35, overflow: "hidden", borderColor: "#ddd", borderWidth: 2, marginVertical: 10 },
    profileImg: { width: "100%", height: "100%" },
    memberLabel: { fontSize: 13, color: "#444", marginBottom: 10 },
    label: { fontSize: 14, marginTop: 10 },
    input: { backgroundColor: "#fafafa", padding: 10, marginTop: 5, borderRadius: 10, borderWidth: 1, borderColor: "#ccc" },
    paymentBox: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", padding: 14, borderRadius: 10, marginTop: 12, flexDirection: "row", justifyContent: "space-between" },
    deleteBtn: { fontSize: 20, color: "#b50000" },
    addPaymentBtn: { backgroundColor: "#ffffff", padding: 12, marginTop: 12, borderRadius: 10, borderWidth: 1, borderColor: "#ccc" },
    paymentForm: { backgroundColor: "#ffffff", padding: 14, borderRadius: 12, marginTop: 12, borderWidth: 1, borderColor: "#ddd" },
    inputLarge: { width: "100%", backgroundColor: "#fafafa", padding: 12, borderRadius: 10, marginTop: 6 },
    saveCardBtn: { marginTop: 10, backgroundColor: "#c10000", padding: 12, borderRadius: 10 },
    whiteBtn: { marginTop: 10, backgroundColor: "#ffffff", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#ccc" },
    deleteAccountBtn: { marginTop: 10, backgroundColor: "#c10000", padding: 12, borderRadius: 10 },
    cardSmall: { fontSize: 12, color: "#777" },
});