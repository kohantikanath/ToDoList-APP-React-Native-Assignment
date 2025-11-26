# TodoListApp

[Demo Link TODOLIST-APP](https://drive.google.com/file/d/1ikV4jaY0TkU9FUqtNAhCh15aQfWaKMMp/view?usp=sharing)

A simple and intuitive Todo List Application built using React Native and Expo CLI, designed to manage and track your tasks efficiently. This project features separate screens for managing all tasks and viewing completed tasks.

## Features

- Add new tasks
- Mark tasks as completed
- Delete tasks
- View completed tasks
- Search Task
- Edit the task
- Persistent storage using AsyncStorage

## Screens

- **Todo List Screen**:Displays all tasks with options to toggle completion status.
- **Completed Tasks Screen**: Displays all completed tasks.

## Installation

# TodoListApp

[Demo Video (preview)](https://drive.google.com/file/d/1ikV4jaY0TkU9FUqtNAhCh15aQfWaKMMp/view?usp=sharing)

Lightweight To‑Do list app built with React Native and the Expo managed workflow. It implements the features required by the Assignment A — Simple To‑Do List and includes a few optional improvements.

## How this project maps to the assignment

- Required: Add task (text input + button) — implemented via the Add Task modal and FAB.
- Required: Toggle complete/incomplete — implemented in each `TodoItem` and persisted.
- Required: Delete a task — implemented in each `TodoItem`.
- Required: FlatList — used to render tasks in `TodoListScreen` and `CompletedTasksScreen`.
- Optional stretch: Local persistence with AsyncStorage — implemented in `src/utils/storage.js`.

Extras included in this project:

- Search/filter tasks on the Todo List screen.
- Edit task inline by tapping a task.
- Separate Completed Tasks screen (bottom-tab navigation).
- Stable `id` values for tasks (improves FlatList behaviour).

## Folder structure (relevant files)

```
App.js
src/
    components/
        AddTaskModel.js
        TodoItem.js
    navigation/
        BottomTabs.js
    screens/
        TodoListScreen.js
        CompletedTasksScreen.js
    utils/
        storage.js
```

## Run in Expo Go (recommended)

This project is built for the Expo managed workflow. To run it in Expo Go on your phone:

1. Install dependencies

```powershell
npm install
```

2. Install Expo-friendly versions of navigation and native deps (recommended)

```powershell
npx expo install @react-navigation/native @react-navigation/bottom-tabs react-native-gesture-handler react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
```

3. Start the dev server and open in Expo Go

```powershell
npx expo start -c
# then scan the QR code with Expo Go on your device
```

Notes:

- `@expo/vector-icons` is provided by Expo — this project uses Expo icons.
- A `babel.config.js` with the `react-native-reanimated/plugin` has been added for Reanimated compatibility.

## How to use

- Add a task: press the floating action button (FAB), type a name, then Add.
- Toggle complete: press the check/undo icon for a task.
- Delete: press the trash icon on a task.
- Edit: tap the task text to edit inline.
- View completed tasks: switch to the "Completed Tasks" tab.

## Assignment checklist (final)

- Add task: ✅
- Toggle complete/incomplete: ✅
- Delete task: ✅
- FlatList + React state: ✅
- AsyncStorage persistence (optional): ✅

## Submission notes

- The app meets the Assignment A requirements and includes small extra features (search, edit, completed-tasks screen, stable ids).

## Contact / demo

- Demo video: see the link at the top.
