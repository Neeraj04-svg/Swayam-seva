import { Department } from "@/types";
import { Building, Mail, User, BarChart } from "lucide-react";

export default function DepartmentCard({ department }: { department: Department }) {
    const resolutionRate = (department.resolvedReports / department.totalReports) * 100;

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-lg">
                    <Building className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{department.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">ID: {department.id}</p>
                </div>
            </div>
            
            <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <User size={16} className="text-gray-500" />
                    <span><strong>Head:</strong> {department.head}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <Mail size={16} className="text-gray-500" />
                    {/* FIX: Wrap the href value in backticks `` */}
                    <a href={`mailto:${department.contact}`} className="text-blue-500 hover:underline">{department.contact}</a>
                </div>
                <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <BarChart size={16} className="text-gray-500" />
                    <span><strong>Resolution Rate:</strong> {resolutionRate.toFixed(1)}%</span>
                </div>
            </div>
        </div>
    );
}