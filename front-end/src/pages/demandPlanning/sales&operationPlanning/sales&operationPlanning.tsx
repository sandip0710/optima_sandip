import React, { useState, useEffect } from "react";
import { Task, ViewMode, Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";

import { ViewSwitcher } from "./viewSwitcher";
import { getStartEndDateForProject, transformDataToTasks } from "./sAndOpPlanning.helper";
import TaskListTable from "./taskListTable";
import SplitPopup from "./splitPopup";

const SalesAndOperationPlanning = () => {
    const data = [
        {
            "id": "loc-1",
            "name": "Falta",
            "lines": [
                {
                    "id": "line-1",
                    "name": "Line 1",
                    "orders": [
                        {
                            "id": "order-1",
                            "name": "Sterling and (20005023) - 101.6MW - R3",
                            "start": "2025-06-01",
                            "end": "2025-06-15",
                            "customer": "Sterling",
                            "projectCode": "20005023",
                            "capacity": 101.6
                        },
                        {
                            "id": "order-2",
                            "name": "Kishan Infrastructure (10014559) - 3.84MW - R3",
                            "start": "2025-06-03",
                            "end": "2025-06-06",
                            "customer": "Kishan Infrastructure",
                            "projectCode": "10014559",
                            "capacity": 3.84
                        },
                        {
                            "id": "order-3",
                            "name": "Cleanmax Enviro (20005329) - 12.75MW - R3",
                            "start": "2025-06-08",
                            "end": "2025-06-12",
                            "customer": "Cleanmax Enviro",
                            "projectCode": "20005329",
                            "capacity": 12.75
                        }
                    ]
                },
                {
                    "id": "line-2",
                    "name": "Line 2",
                    "orders": [
                        {
                            "id": "order-4",
                            "name": "Adani Green (10014752) - 23.77MW - R3",
                            "start": "2025-06-10",
                            "end": "2025-06-18",
                            "customer": "Adani Green",
                            "projectCode": "10014752",
                            "capacity": 23.77
                        },
                        {
                            "id": "order-5",
                            "name": "JSW Renew (10014863) - 24.85MW - R3",
                            "start": "2025-06-19",
                            "end": "2025-06-29",
                            "customer": "JSW Renew",
                            "projectCode": "10014863",
                            "capacity": 24.85
                        }
                    ]
                }
            ]
        },
        {
            "id": "loc-2",
            "name": "Chennai",
            "lines": [
                {
                    "id": "line-1",
                    "name": "Line 1",
                    "orders": [
                        {
                            "id": "order-6",
                            "name": "Tata Power (10015999) - 20.00MW - R1",
                            "start": "2025-06-05",
                            "end": "2025-06-15",
                            "customer": "Tata Power",
                            "projectCode": "10015999",
                            "capacity": 20
                        },
                        {
                            "id": "order-7",
                            "name": "Reliance Solar (10016001) - 18.00MW - R2",
                            "start": "2025-06-16",
                            "end": "2025-06-25",
                            "customer": "Reliance Solar",
                            "projectCode": "10016001",
                            "capacity": 18
                        }
                    ]
                },
                {
                    "id": "line-2",
                    "name": "Line 2",
                    "orders": [
                        {
                            "id": "order-8",
                            "name": "Renew Power (10016005) - 30.00MW - R2",
                            "start": "2025-06-08",
                            "end": "2025-06-20",
                            "customer": "Renew Power",
                            "projectCode": "10016005",
                            "capacity": 30
                        },
                        {
                            "id": "order-9",
                            "name": "Azure Power (10016006) - 15.50MW - R2",
                            "start": "2025-06-21",
                            "end": "2025-06-28",
                            "customer": "Azure Power",
                            "projectCode": "10016006",
                            "capacity": 15.5
                        }
                    ]
                }
            ]
        }
    ]

    const [view, setView] = useState<ViewMode>(ViewMode.Day);
    const [tasks, setTasks] = useState<Task[]>(transformDataToTasks(data));
    const [isChecked, setIsChecked] = useState(true);
    const [renderKey, setRenderKey] = useState(0); // Single key for forcing complete re-render
    const [taskUpdateCounter, setTaskUpdateCounter] = useState(0); // Track task updates
    
    // Monitor task changes for debugging
    useEffect(() => {
        console.log('Tasks state updated:', tasks.length, 'tasks');
        console.log('Task projects:', tasks.map(t => ({ id: t.id, name: t.name, project: t.project, type: t.type })));
        setTaskUpdateCounter(prev => prev + 1);
    }, [tasks]);
    
    // Function to force Gantt chart re-render
    // This uses the renderKey pattern to force React to completely re-mount the Gantt component
    // when data changes, ensuring the chart updates properly
    const forceGanttUpdate = () => {
        setRenderKey(prev => {
            const newKey = prev + 1;
            console.log('Forcing Gantt chart re-render with new renderKey:', newKey);
            return newKey;
        });
    };

    // Function to update tasks state and ensure Gantt chart re-renders
    const updateTasksAndReRender = (newTasks: Task[]) => {
        console.log('Updating tasks state with new data:', newTasks.length, 'tasks');
        
        // Create completely new Date objects and add unique identifiers
        const tasksWithNewDates = newTasks.map(task => ({
            ...task,
            start: new Date(task.start),
            end: new Date(task.end),
            _renderId: Date.now() + Math.random()
        }));
        
        // Update tasks state
        setTasks(tasksWithNewDates);
        
        // Force Gantt chart re-render after a short delay
        setTimeout(() => forceGanttUpdate(), 50);
    };

    // Split popup state
    const [splitPopup, setSplitPopup] = useState({
        isVisible: false,
        position: { x: 0, y: 0 },
        taskId: '',
        taskName: ''
    });

    // Selected task for operations
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const getColumnWidth = (viewMode: ViewMode) => {
        switch (viewMode) {
            case ViewMode.Year: return 350;
            case ViewMode.Month: return 300;
            case ViewMode.Week: return 250;
            default: return 105;
        }
    };

    const handleTaskChange = (updatedTask: Task) => {
        const newTasks = tasks.map(task => task.id === updatedTask.id ? updatedTask : task);

        // If the task was moved to a different project (line), update it
        if (updatedTask.project) {
            const [start, end] = getStartEndDateForProject(newTasks, updatedTask.project);
            const projectIndex = newTasks.findIndex(task => task.id === updatedTask.project);
            const project = newTasks[projectIndex];

            if (project.start.getTime() !== start.getTime() || project.end.getTime() !== end.getTime()) {
                newTasks[projectIndex] = { ...project, start, end };
            }
        }

        updateTasksAndReRender(newTasks);
    };

    const handleTaskDelete = (task: Task) => {
        if (window.confirm(`Are you sure about deleting ${task.name}?`)) {
            const newTasks = tasks.filter(t => t.id !== task.id);
            updateTasksAndReRender(newTasks);
        }
    };

    const handleProgressChange = (task: Task) => {
        console.log("On progress change Id:", task.id);
        const newTasks = tasks.map(t => t.id === task.id ? task : t);
        updateTasksAndReRender(newTasks);
    };

    const handleClick = (task: Task) => {
        console.log("Clicked task Id:", task.id);
        console.log("Clicked task type:", task.type);
        console.log("Clicked task name:", task.name);
        
        // Only select actual tasks, not projects/lines
        if (task.type === "task") {
            setSelectedTask(task);
        }
    };

    const handleSelect = (task: Task, isSelected: boolean) => {
        console.log(`${task.name} was ${isSelected ? "selected" : "unselected"}`);
        console.log(`Task type: ${task.type}`);
        
        // Only select actual tasks, not projects/lines
        if (isSelected && task.type === "task") {
            setSelectedTask(task);
        } else if (!isSelected && selectedTask?.id === task.id) {
            // Clear selection if the selected task is deselected
            setSelectedTask(null);
        }
    };

    const handleExpanderClick = (task: Task) => {
        const newTasks = tasks.map(t => (t.id === task.id ? { ...t, hideChildren: !t.hideChildren } : t));
        updateTasksAndReRender(newTasks);
    };

    const handleAddTask = (parent: Task) => {
        const now = new Date();
        const newTask: Task = {
            id: Date.now().toString(),
            name: "New Task",
            type: "task",
            start: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
            end: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2),
            progress: 0,
            project: parent.id
        };
        const newTasks = [...tasks, newTask];
        updateTasksAndReRender(newTasks);
    };

    // Split functionality
    const handleSplitClick = () => {
        if (!selectedTask || selectedTask.type !== "task") {
            alert("Please select a task to split.");
            return;
        }
        
        // Calculate duration manually
        const duration = Math.ceil((selectedTask.end.getTime() - selectedTask.start.getTime()) / (1000 * 60 * 60 * 24));
        if (duration <= 1) {
            alert("Task must have duration greater than 1 day to split.");
            return;
        }

        setSplitPopup({
            isVisible: true,
            position: { x: 100, y: 100 },
            taskId: selectedTask.id,
            taskName: selectedTask.name
        });
    };

    const handleSplitConfirm = (days: number) => {
        const task = tasks.find(t => t.id === splitPopup.taskId);
        if (!task || task.type !== "task") return;

        // Calculate duration manually
        const duration = Math.ceil((task.end.getTime() - task.start.getTime()) / (1000 * 60 * 60 * 24));
        if (days < 1 || days >= duration) {
            alert("Invalid split duration. Must be at least 1 day and less than task duration.");
            return;
        }

        const part1Start = new Date(task.start);
        const part1End = new Date(task.start.getTime() + days * 24 * 60 * 60 * 1000);
        
        // Add a 1-day gap between parts
        const gapDays = 1;
        const part2Start = new Date(part1End.getTime() + gapDays * 24 * 60 * 60 * 1000);
        const part2End = new Date(task.end.getTime() + gapDays * 24 * 60 * 60 * 1000);

        // Create part 1 - same line as original
        const part1Id = `${task.id}-part1`;
        const part1: Task = {
            id: part1Id,
            name: `${task.name} - Part 1`,
            type: "task",
            start: part1Start,
            end: part1End,
            progress: task.progress / 2,
            project: task.project // Same line as original
        };

        // Create part 2 - same line as original
        const part2Id = `${task.id}-part2`;
        const part2: Task = {
            id: part2Id,
            name: `${task.name} - Part 2`,
            type: "task",
            start: part2Start,
            end: part2End,
            progress: task.progress / 2,
            project: task.project // Same line as original
        };

        // Debug: Log the project IDs to ensure they're the same
        console.log('Original task project:', task.project);
        console.log('Part 1 project:', part1.project);
        console.log('Part 2 project:', part2.project);

        // Remove original task and add split parts in the correct position
        const newTasks = [...tasks];
        const originalIndex = newTasks.findIndex(t => t.id === task.id);
        
        if (originalIndex !== -1) {
            // Replace the original task with the two split parts
            newTasks.splice(originalIndex, 1, part1, part2);
        } else {
            // Fallback: remove original and add parts at the end
            const filteredTasks = newTasks.filter(t => t.id !== task.id);
            newTasks.length = 0;
            newTasks.push(...filteredTasks, part1, part2);
        }
        
        updateTasksAndReRender(newTasks);
    };

    const handleSplitClose = () => {
        setSplitPopup({
            isVisible: false,
            position: { x: 0, y: 0 },
            taskId: '',
            taskName: ''
        });
    };

    return (
        <div className="p-6 bg-white relative">
            <ViewSwitcher
                onViewModeChange={setView}
                onViewListChange={setIsChecked}
                isChecked={isChecked}
            />

            <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-2">
                Sales and Operation Planing
            </h3>

            {/* Action buttons */}
            <div className="mb-4 flex gap-2">
                <button
                    onClick={handleSplitClick}
                    disabled={!selectedTask || selectedTask.type !== "task"}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    Split Task
                </button>
                {selectedTask && (
                    <span className="px-4 py-2 bg-gray-100 rounded">
                        Selected: {selectedTask.name} (ID: {selectedTask.id}, Type: {selectedTask.type})
                    </span>
                )}
            </div>

            <Gantt
                key={`gantt-${renderKey}-${taskUpdateCounter}-${Date.now()}`}
                tasks={tasks}
                viewMode={view}
                onDateChange={handleTaskChange}
                onDelete={handleTaskDelete}
                onProgressChange={handleProgressChange}
                onClick={handleClick}
                onSelect={handleSelect}
                onExpanderClick={handleExpanderClick}
                listCellWidth={isChecked ? "295px" : ""}
                columnWidth={getColumnWidth(view)}
                rowHeight={40}
                timeStep={100}
                todayColor="rgba(255, 255, 255, 0.6)"

                TaskListHeader={({ headerHeight }) => (
                    <div
                        className="flex items-center px-4 font-medium text-gray-700 border border-gray-300"
                        style={{ height: headerHeight }}
                    >
                        Location
                    </div>
                )}
                TaskListTable={(props) => (
                    <TaskListTable {...props} handleAddTask={handleAddTask} />
                )}
            />

            <SplitPopup
                isVisible={splitPopup.isVisible}
                onClose={handleSplitClose}
                onConfirm={handleSplitConfirm}
                position={splitPopup.position}
                taskName={splitPopup.taskName}
            />
        </div>
    );
};

export default SalesAndOperationPlanning;
