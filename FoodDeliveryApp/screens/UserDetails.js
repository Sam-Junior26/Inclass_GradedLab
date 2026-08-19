import { View, Text, KeyboardAvoidingView, StyleSheet, TextInput, Pressable, Alert } from "react-native";
import { useState } from "react";

export default function UserDetails(){
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")

    function SubmitForm(){
        if(!name || !email || !phoneNumber){
            alert("please fill in the empty fields")
        }
    }

    return (
        <KeyboardAvoidingView style={styles.container}>
            <View style={styles.container}>

                <View style={styles.formContainer}>

                    <Text style={styles.titleText}>Name</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Enter your name..."
                        placeholderTextColor={"black"}
                        value={name}
                        onChangeText={value => setName(value)}
                    />

                    <Text style={styles.titleText}>Email</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Enter your email..."
                        placeholderTextColor={"black"}
                        keyboardType="email-address"
                        value={email}
                        onChangeText={value => setEmail(value)}
                    />

                    <Text style={styles.titleText}>Phone Number</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="+27"
                        placeholderTextColor={"black"}
                        value={phoneNumber}
                        onChangeText={value => setPhoneNumber(value)}
                    />

                    <Pressable onPress={SubmitForm} style={styles.buttonContainer}>
                        <Text style={styles.titleText}>Submit Form</Text>
                    </Pressable>
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    formContainer: {
        backgroundColor: "#a0e6f8",
        width: 300,
        marginBottom: 200,
        padding: 20,
        borderRadius: 10
    },
    textInput: {
        borderWidth: 1,
        padding: 15,
        margin: 5,
        borderRadius: 5
    },
    titleText: {
        margin: 10,
        fontWeight: "bold"
    },
    buttonContainer: {
        backgroundColor: "#07c0cd",
        marginTop: 10,
        alignItems: "center",
        borderRadius: 5
    }
})