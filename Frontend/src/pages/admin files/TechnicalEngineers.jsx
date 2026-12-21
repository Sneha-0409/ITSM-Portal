import { useState } from 'react';
import {
    Users,
    UserCheck,
    Ticket,
    Clock,
    Search
} from 'lucide-react';

import './TechnicalEngineers.css';

function TechnicalEngineers() {

    const [engineers, setEngineers] = useState([
        {
            id: 'ENG-001',
            name: 'Amit Verma',
            eid: '094672',
            email: 'amit.verma@ncl.co.in',
            department: 'IT Department',
            specialization: 'Hardware',
            assignedTickets: 3,
            availability: 'Available'
        },
        {
            id: 'ENG-002',
            name: 'Priya Singh',
            eid: '094673',
            email: 'priya.singh@ncl.co.in',
            department: 'IT Department',
            specialization: 'Software',
            assignedTickets: 2,
            availability: 'Available'
        },
        {
            id: 'ENG-003',
            name: 'Rahul Kumar',
            eid: '094676',
            email: 'rahul.kumar@ncl.co.in',
            department: 'IT Department',
            specialization: 'Network',
            assignedTickets: 1,
            availability: 'On Leave'
        },
        {
            id: 'ENG-004',
            name: 'Neha Sharma',
            eid: '094677',
            email: 'neha.sharma@ncl.co.in',
            department: 'IT Department',
            specialization: 'Hardware',
            assignedTickets: 0,
            availability: 'Available'
        },
        {
            id: 'ENG-005',
            name: 'Rohit Verma',
            eid: '094678',
            email: 'rohit.verma@ncl.co.in',
            department: 'IT Department',
            specialization: 'Software',
            assignedTickets: 2,
            availability: 'On Leave'
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');
    const [specializationFilter, setSpecializationFilter] = useState('All Specializations');
    const [selectedEngineer, setSelectedEngineer] = useState(null);

    const handleAvailabilityChange = () => {
        const newAvailability =
            selectedEngineer.availability === 'Available'
                ? 'On Leave'
                : 'Available';

        const updatedEngineer = {
            ...selectedEngineer,
            availability: newAvailability
        };

        setEngineers((prevEngineers) =>
            prevEngineers.map((engineer) =>
                engineer.id === selectedEngineer.id
                    ? updatedEngineer
                    : engineer
            )
        );

        setSelectedEngineer(updatedEngineer);
    };

    const filteredEngineers = engineers.filter((engineer) => {
        const matchesSearch =
            engineer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            engineer.eid.toLowerCase().includes(searchTerm.toLowerCase()) ||
            engineer.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesAvailability =
            availabilityFilter === 'All Availability' ||
            engineer.availability === availabilityFilter;

        const matchesSpecialization =
            specializationFilter === 'All Specializations' ||
            engineer.specialization === specializationFilter;

        return matchesSearch && matchesAvailability && matchesSpecialization;
    });

    return (
        <div className="admin-engineers-page">

            <div className="engineers-heading">
                <h1>Technical Engineers</h1>
                <p>
                    Manage technical engineers and monitor their ticket assignments.
                </p>
            </div>

            <div className="engineers-stats">

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon green">
                        <Users />
                    </div>
                    <div>
                        <p>Total Engineers</p>
                        <h2>{engineers.length}</h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon blue">
                        <UserCheck />
                    </div>
                    <div>
                        <p>Available Engineers</p>
                        <h2>
                            {engineers.filter(
                                (engineer) => engineer.availability === 'Available'
                            ).length}
                        </h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon orange">
                        <Ticket />
                    </div>
                    <div>
                        <p>Assigned Tickets</p>
                        <h2>
                            {engineers.reduce(
                                (total, engineer) => total + engineer.assignedTickets,
                                0
                            )}
                        </h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon purple">
                        <Clock />
                    </div>
                    <div>
                        <p>Engineers On Leave</p>
                        <h2>
                            {engineers.filter(
                                (engineer) => engineer.availability === 'On Leave'
                            ).length}
                        </h2>
                    </div>
                </div>

            </div>

            <div className="engineers-filters">

                <div className="engineer-search-box">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search by Name, Employee ID or Email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <select
                    value={availabilityFilter}
                    onChange={(e) => setAvailabilityFilter(e.target.value)}
                >
                    <option value="All Availability">All Availability</option>
                    <option value="Available">Available</option>
                    <option value="On Leave">On Leave</option>
                </select>

                <select
                    value={specializationFilter}
                    onChange={(e) => setSpecializationFilter(e.target.value)}
                >
                    <option value="All Specializations">All Specializations</option>
                    <option value="Hardware">Hardware</option>
                    <option value="Software">Software</option>
                    <option value="Network">Network</option>
                </select>

            </div>

            <div className="engineers-table-card">

                <div className="engineers-table-header">
                    <h2>All Technical Engineers</h2>
                    <span>Showing {filteredEngineers.length} engineers</span>
                </div>

                <div className="engineers-table-wrapper">
                    <table className="engineers-table">

                        <thead>
                            <tr>
                                <th>Engineer ID</th>
                                <th>Name</th>
                                <th>Employee ID</th>
                                <th>Department</th>
                                <th>Specialization</th>
                                <th>Assigned Tickets</th>
                                <th>Availability</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEngineers.length > 0 ? (
                                filteredEngineers.map((engineer) => (
                                    <tr key={engineer.id}>

                                        <td>{engineer.id}</td>

                                        <td className="engineer-name-cell">
                                            {engineer.name}
                                        </td>

                                        <td>{engineer.eid}</td>

                                        <td>{engineer.department}</td>

                                        <td>{engineer.specialization}</td>

                                        <td>{engineer.assignedTickets}</td>

                                        <td>
                                            <span
                                                className={`availability-badge ${engineer.availability === 'Available'
                                                        ? 'available'
                                                        : 'on-leave'
                                                    }`}
                                            >
                                                {engineer.availability}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-engineer-btn"
                                                onClick={() => setSelectedEngineer(engineer)}
                                            >
                                                View
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="no-engineers">
                                        No technical engineers found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

            {selectedEngineer && (
                <div className="engineer-modal-overlay">

                    <div className="engineer-modal">

                        <div className="engineer-modal-header">
                            <div>
                                <h2>Engineer Details</h2>
                                <p>View technical engineer information and workload.</p>
                            </div>

                            <button
                                className="close-engineer-modal"
                                onClick={() => setSelectedEngineer(null)}
                            >
                                ×
                            </button>
                        </div>

                        <div className="engineer-modal-details">

                            <div>
                                <span>Full Name</span>
                                <strong>{selectedEngineer.name}</strong>
                            </div>

                            <div>
                                <span>Engineer ID</span>
                                <strong>{selectedEngineer.id}</strong>
                            </div>

                            <div>
                                <span>Employee ID</span>
                                <strong>{selectedEngineer.eid}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedEngineer.email}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedEngineer.department}</strong>
                            </div>

                            <div>
                                <span>Specialization</span>
                                <strong>{selectedEngineer.specialization}</strong>
                            </div>

                            <div>
                                <span>Assigned Tickets</span>
                                <strong>{selectedEngineer.assignedTickets}</strong>
                            </div>

                            <div>
                                <span>Availability</span>
                                <strong>{selectedEngineer.availability}</strong>
                            </div>

                            <div className="engineer-availability-control">
                                <button
                                    className={
                                        selectedEngineer.availability === 'Available'
                                            ? 'mark-leave-btn'
                                            : 'mark-available-btn'
                                    }
                                    onClick={handleAvailabilityChange}
                                >
                                    {selectedEngineer.availability === 'Available'
                                        ? 'Mark as On Leave'
                                        : 'Mark as Available'}
                                </button>
                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default TechnicalEngineers;