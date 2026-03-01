import React from "react";
import { View, Text, StyleSheet } from "react-native";

const statusColors = {
    todo: "#999",
    in_progress: "#3498db",
    done: "#2ecc71"
};

export const TaskItem = ({ task }) => {
    return (
        <View style={[styles.container, { borderLeftColor: statusColors[task.status] }]}>
            <Text>{task.title}</Text>
            <Text>{task.status}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 12,
        borderLeftWidth: 5,
        marginBottom: 8,
        backgroundColor: "#fff"
    }
});