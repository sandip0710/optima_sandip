import React, { useState } from "react";
import { Task, ViewMode, Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";

import { ViewSwitcher } from "./viewSwitcher";
import { getStartEndDateForProject, transformDataToTasks } from "./sAndOpPlanning.helper";
import TaskListTable from "./taskListTable";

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

    const getColumnWidth = (viewMode: ViewMode) => {
        switch (viewMode) {
            case ViewMode.Year: return 350;
            case ViewMode.Month: return 300;
            case ViewMode.Week: return 250;
            default: return 105;
        }
    };

    const handleTaskChange = (updatedTask: Task) => {
        let newTasks = tasks.map(task => task.id === updatedTask.id ? updatedTask : task);

        if (updatedTask.project) {
            const [start, end] = getStartEndDateForProject(newTasks, updatedTask.project);
            const projectIndex = newTasks.findIndex(task => task.id === updatedTask.project);
            const project = newTasks[projectIndex];

            if (project.start.getTime() !== start.getTime() || project.end.getTime() !== end.getTime()) {
                newTasks[projectIndex] = { ...project, start, end };
            }
        }

        setTasks(newTasks);
    };

    const handleTaskDelete = (task: Task) => {
        if (window.confirm(`Are you sure about deleting ${task.name}?`)) {
            setTasks(tasks.filter(t => t.id !== task.id));
        }
    };

    const handleProgressChange = (task: Task) => {
        console.log("On progress change Id:", task.id);
        setTasks(tasks.map(t => t.id === task.id ? task : t));
    };

    const handleClick = (task: Task) => {
        console.log("Clicked task Id:", task.id);
    };

    const handleSelect = (task: Task, isSelected: boolean) => {
        console.log(`${task.name} was ${isSelected ? "selected" : "unselected"}`);
    };

    const handleExpanderClick = (task: Task) => {
        setTasks(tasks.map(t => (t.id === task.id ? { ...t, hideChildren: !t.hideChildren } : t)));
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
        setTasks(prev => [...prev, newTask]);
    };


    return (
        <div className="p-6 bg-white ">
            <ViewSwitcher
                onViewModeChange={setView}
                onViewListChange={setIsChecked}
                isChecked={isChecked}
            />

            <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-2">
                Sales and Operation Planing
            </h3>

            <Gantt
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
        </div>

    );
};

export default SalesAndOperationPlanning;
