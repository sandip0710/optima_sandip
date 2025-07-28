import { Task } from "gantt-task-react";


export const getStartEndDateForProject = (
  tasks: Task[],
  projectId: string
): [Date, Date] => {
  const projectTasks = tasks.filter(task => task.project === projectId);

  if (projectTasks.length === 0) {
    // Fallback to current date if no children
    const now = new Date();
    return [now, now];
  }

  let start = projectTasks[0].start;
  let end = projectTasks[0].end;

  for (const task of projectTasks) {
    if (task.start < start) start = task.start;
    if (task.end > end) end = task.end;
  }

  return [start, end];
};

export const transformDataToTasks = (data: any[]): Task[] => {
  const tasks: Task[] = [];

  data.forEach((location) => {
    const locationId = location.id;

    // Placeholder dates for location project
    let locationTask: Task = {
      id: locationId,
      name: location.name,
      type: "project",
      start: new Date(),
      end: new Date(),
      hideChildren: false,
      progress: 20
    };

    tasks.push(locationTask);

    location.lines.forEach((line: any) => {
      const lineId = `${locationId}-${line.id}`;

      // Add line (plant) as project under location
      let lineTask: Task = {
        id: lineId,
        name: line.name,
        type: "project",
        start: new Date(),
        end: new Date(),
        project: locationId,
        hideChildren: false,
        progress: 0
      };

      tasks.push(lineTask);

      // Add orders as tasks under line
      line.orders.forEach((order: any) => {
        const orderTask: Task = {
          id: order.id,
          name: order.name,
          type: "task",
          start: new Date(order.start),
          end: new Date(order.end),
          progress: 0,
          project: lineId
        };
        tasks.push(orderTask);
      });

      // Calculate line start/end from child orders
      const [lineStart, lineEnd] = getStartEndDateForProject(tasks, lineId);
      lineTask.start = lineStart;
      lineTask.end = lineEnd;
    });

    // Calculate location start/end from child lines
    const [locStart, locEnd] = getStartEndDateForProject(tasks, locationId);
    locationTask.start = locStart;
    locationTask.end = locEnd;
  });

  return tasks;
};


