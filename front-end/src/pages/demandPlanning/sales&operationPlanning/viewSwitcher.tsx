import React from "react";
import { ViewMode } from "gantt-task-react";

type ViewSwitcherProps = {
    onViewModeChange: (viewMode: ViewMode) => void;
    onViewListChange: (isChecked: boolean) => void;
    isChecked: boolean;
};

export const ViewSwitcher = ({
    onViewModeChange,
    onViewListChange,
    isChecked,
}: ViewSwitcherProps) => {
    return (
        <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl shadow-sm mb-4">
            <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">View Mode</label>
                <select
                    onChange={(e) => onViewModeChange(e.target.value as ViewMode)}
                    className="px-3 py-2 rounded-md border border-gray-300 text-sm text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {Object.values(ViewMode).map((mode) => (
                        <option value={mode} key={mode}>
                            {mode}
                        </option>
                    ))}
                </select>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => onViewListChange(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                Show Task List
            </label>
        </div>

    );
};
