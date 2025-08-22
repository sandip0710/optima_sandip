import React, { useState } from 'react';

// Example component showing how to use renderKey for forcing re-renders
const RenderKeyExample = () => {
    const [data, setData] = useState([1, 2, 3, 4, 5]);
    const [renderKey, setRenderKey] = useState(0);

    // Function to force component re-render
    const forceUpdate = () => {
        setRenderKey(prev => prev + 1);
        console.log('Forcing re-render with new key:', renderKey + 1);
    };

    // Function to update data
    const updateData = () => {
        setData([...data, Math.random()]);
        // Force re-render after data change
        forceUpdate();
    };

    return (
        <div>
            <h2>RenderKey Pattern Example</h2>
            
            {/* Component with key prop that forces re-mount when renderKey changes */}
            <div key={`component-${renderKey}`} className="border p-4 m-2">
                <h3>Component with renderKey: {renderKey}</h3>
                <p>Data: {data.join(', ')}</p>
                <p>This component will completely re-mount when renderKey changes</p>
            </div>

            <button onClick={updateData} className="bg-blue-500 text-white px-4 py-2 rounded">
                Update Data & Force Re-render
            </button>

            <button onClick={forceUpdate} className="bg-red-500 text-white px-4 py-2 rounded ml-2">
                Force Re-render Only
            </button>

            <div className="mt-4 p-4 bg-gray-100">
                <h4>How it works:</h4>
                <ul className="list-disc pl-4">
                    <li>When renderKey changes, React treats it as a completely new component</li>
                    <li>This forces a complete re-mount instead of just a re-render</li>
                    <li>Useful for components that don't update properly with normal state changes</li>
                    <li>Common use cases: charts, complex UI components, third-party libraries</li>
                </ul>
            </div>
        </div>
    );
};

export default RenderKeyExample; 