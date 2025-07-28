import { useState } from "react";
import { VikiTable } from "@components/Table/Table";
import { useManualSalesOrderData, useManualSalesOrderStoreActions } from "store/demandPlanning/manualSalesOrder.store";
import { toast } from "react-toastify";
import { manualSalesOrderColumns } from "Config/columns.config";

export interface SalesOrderFormType {
    Material: string;
    MaterialCode: string;
    CRDD: string;
    Plant: string;
    Customer: string;
    Geography: string;
    OrderQty: string;
}

const ManualSalesOrder = () => {
    const [data, setData] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    //const salesOrders = useManualSalesOrderData();
    const { createSalesOrder } = useManualSalesOrderStoreActions();

    const [form, setForm] = useState<SalesOrderFormType>({
        Material: "",
        MaterialCode: "",
        CRDD: "",
        Plant: "",
        Customer: "",
        Geography: "",
        OrderQty: "",
    });

    const [errors, setErrors] = useState<Partial<Record<keyof SalesOrderFormType, string>>>({});



    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const newErrors: Partial<Record<keyof SalesOrderFormType, string>> = {};
        if (!form.Material.trim()) newErrors.Material = "Material Description is required";
        if (!form.MaterialCode.trim()) newErrors.MaterialCode = "Material Code is required";
        if (!form.CRDD) newErrors.CRDD = "CRDD is required";
        if (!form.Plant.trim()) newErrors.Plant = "Plant is required";
        if (!form.Customer.trim()) newErrors.Customer = "Customer is required";
        if (!form.Geography.trim()) newErrors.Geography = "Geography is required";
        if (!form.OrderQty || Number(form.OrderQty) <= 0)
            newErrors.OrderQty = "Order Quantity must be greater than zero";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        await createSalesOrder(form);

        setData((prev) => [
            ...prev,
            {
                Material: form.Material,
                MaterialCode: form.MaterialCode,
                CRDD: form.CRDD,
                Plant: form.Plant,
                Customer: form.Customer,
                Geography: form.Geography,
                OrderQty: form.OrderQty,
            },
        ]);

        setForm({
            Material: "",
            MaterialCode: "",
            CRDD: "",
            Plant: "",
            Customer: "",
            Geography: "",
            OrderQty: "",
        });

        setOpenModal(false);
        toast.success("Sales order created successfully");
    };

    return (
        <div >
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => {
                        setForm({
                            Material: "",
                            MaterialCode: "",
                            CRDD: "",
                            Plant: "",
                            Customer: "",
                            Geography: "",
                            OrderQty: "",
                        });
                        setErrors({});
                        setOpenModal(true);
                    }}

                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-blue-500 hover:to-indigo-600 text-white px-4 py-2 rounded-md transition-all duration-200 cursor-pointer"
                >
                    + Add Sales Order
                </button>
            </div>

            <VikiTable title="" columns={manualSalesOrderColumns} data={data} pageSize={6} />

            {openModal && (
                <div
                    style={{ zIndex: 9999 }}
                    className="fixed inset-0 flex items-center justify-center bg-opacity-30 backdrop-blur-sm overflow-y-auto"
                    onClick={() => setOpenModal(false)} // Close on backdrop click
                >
                    <div
                        className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-6 relative"
                        onClick={(e) => e.stopPropagation()} // Prevent modal close on modal content click
                    >
                        <h2 className="text-lg font-semibold mb-4 text-gray-700 border-b border-gray-300 pb-2">
                            Add Sales Order
                        </h2>

                        <form className="grid grid-cols-2 gap-6" onSubmit={handleSubmit} noValidate>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">FG Material Description</label>
                                <input
                                    type="text"
                                    name="Material"
                                    value={form.Material}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.Material ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.Material && <p className="text-red-500 text-xs mt-1">{errors.Material}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">FG Material Code</label>
                                <input
                                    type="text"
                                    name="MaterialCode"
                                    value={form.MaterialCode}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.MaterialCode ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.MaterialCode && <p className="text-red-500 text-xs mt-1">{errors.MaterialCode}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Requested Delivery Date (CRDD)</label>
                                <input
                                    type="date"
                                    name="CRDD"
                                    value={form.CRDD}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${errors.CRDD ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.CRDD && <p className="text-red-500 text-xs mt-1">{errors.CRDD}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Plant</label>
                                <input
                                    type="text"
                                    name="Plant"
                                    value={form.Plant}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.Plant ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.Plant && <p className="text-red-500 text-xs mt-1">{errors.Plant}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
                                <input
                                    type="text"
                                    name="Customer"
                                    value={form.Customer}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.Customer ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.Customer && <p className="text-red-500 text-xs mt-1">{errors.Customer}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Geography</label>
                                <input
                                    type="text"
                                    name="Geography"
                                    value={form.Geography}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.Geography ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.Geography && <p className="text-red-500 text-xs mt-1">{errors.Geography}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Order Quantity (MW)</label>
                                <input
                                    type="number"
                                    name="OrderQty"
                                    value={form.OrderQty}
                                    onChange={handleChange}
                                    className={`w-full h-9 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.OrderQty ? "border-red-500" : "border-gray-300"}`}
                                />
                                {errors.OrderQty && <p className="text-red-500 text-xs mt-1">{errors.OrderQty}</p>}
                            </div>

                            <div className="col-span-2 flex justify-end space-x-3 pt-6">
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
                                >
                                    Submit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setOpenModal(false)}
                                    className="bg-white border border-gray-400 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-100 transition cursor-pointer"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>

                        <button
                            onClick={() => setOpenModal(false)}
                            className="absolute top-2 right-2 text-gray-500 hover:text-black text-lg font-bold cursor-pointer"
                        >
                            &times;
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManualSalesOrder;


