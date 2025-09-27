import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

interface Message {
    user: string;
    ai: string;
}

const AIFirstAid: React.FC = () => {
    const [userInput, setUserInput] = useState('');
    const [responses, setResponses] = useState<Message[]>([]);

    const handleSubmit = async () => {
        if (!userInput.trim()) return;
        // Here you would typically call your AI service to get a response
        const aiResponse = await getAIResponse(userInput);
        setResponses([...responses, { user: userInput, ai: aiResponse }]);
        setUserInput('');
    };

    const getAIResponse = async (input: string): Promise<string> => {
        // Placeholder for AI response logic
        // In a real app, this would be an API call:
        // const response = await axios.post(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.AI.FIRST_AID, { message: input });
        // return response.data.reply;
        return `AI response to: ${input}`;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>AI-Guided First-Aid Support</Text>
            <ScrollView style={styles.chatBox}>
                {responses.map((response, index) => (
                    <View key={index} style={styles.messageContainer}>
                        <Text style={styles.userMessage}>You: {response.user}</Text>
                        <Text style={styles.aiMessage}>AI: {response.ai}</Text>
                    </View>
                ))}
            </ScrollView>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={userInput}
                    onChangeText={setUserInput}
                    placeholder="Type your message..."
                    onSubmitEditing={handleSubmit}
                />
                <Button title="Send" onPress={handleSubmit} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    chatBox: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        marginBottom: 10,
        padding: 10,
    },
    messageContainer: {
        marginBottom: 10,
    },
    userMessage: {
        alignSelf: 'flex-end',
        fontWeight: 'bold',
    },
    aiMessage: {
        alignSelf: 'flex-start',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        borderColor: 'gray',
        borderWidth: 1,
        marginRight: 10,
        padding: 10,
        borderRadius: 5,
    },
});

export default AIFirstAid;