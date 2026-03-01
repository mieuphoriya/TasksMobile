import React from "react";
import { View, FlatList, Button } from "react-native";
import { useTasks } from "../hooks/useTasks";
import { TaskItem } from "../components/TaskItem";
import { simulateTasks } from "../api/taskService";

export const TasksScreen = () => {
    const { tasks } = useTasks();

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Button title="Simulate Tasks" onPress={simulateTasks} />

            <FlatList
                data={tasks}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => <TaskItem task={item} />}
            />
        </View>
    );
};