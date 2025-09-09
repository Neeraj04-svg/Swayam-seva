import db from '@/data/db.json';
import { Department } from '@/types';
import DepartmentCard from '@/components/DepartmentCard';

export default function DepartmentsPage() {
    const { departments } = db as { departments: Department[] };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                Municipal Departments
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept) => (
                    <DepartmentCard key={dept.id} department={dept} />
                ))}
            </div>
        </div>
    );
}