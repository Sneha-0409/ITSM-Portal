import './CreateRequest.css';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext.jsx';

function CreateRequest() {

    const [requestType, setRequestType] = useState('Incident');
    const [category, setCategory] = useState('');
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Select');
    const [attachment, setAttachment] = useState(null);
    const [attachmentUrl, setAttachmentUrl] = useState(null);
    const navigate = useNavigate();
    const { createTicket } = useAdminData();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );
    const [formError, setFormError] = useState('');
    const [submissionSuccess, setSubmissionSuccess] = useState(false);

    const fileInputRef = useRef(null);

    useEffect(() => {
        return () => {
            if (attachmentUrl) {
                URL.revokeObjectURL(attachmentUrl);
            }
        };
    }, [attachmentUrl]);

    const handleAttachmentChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setAttachment(file);
            setAttachmentUrl(URL.createObjectURL(file));
        }
    };

    const handleRemoveAttachment = () => {
        setAttachment(null);
        setAttachmentUrl(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        setFormError('');
        setSubmissionSuccess(false);

        // Validate employee session.
        if (!currentUser || currentUser.role !== 'Employee') {
            setFormError('Please log in as an employee to submit a request.');
            return;
        }

        // Validate required form fields.
        if (
            !category ||
            !subject.trim() ||
            !description.trim() ||
            priority === 'Select'
        ) {
            setFormError('Please fill in all the required fields.');
            return;
        }

        // Create the ticket in shared context.
        const newTicketId = createTicket({
            requestType,
            category,
            subject: subject.trim(),
            description: description.trim(),
            priority,
            employeeEid: currentUser.eid,
            employeeName: currentUser.name,
            employeeEmail: currentUser.email,
            attachmentName: attachment?.name || null
        });

        if (!newTicketId) {
            setFormError('Unable to submit your request. Please try again.');
            return;
        }

        // Display success message.
        setSubmissionSuccess(true);

        // Reset form fields.
        setRequestType('Incident');
        setCategory('');
        setSubject('');
        setDescription('');
        setPriority('Select');

        // Reset attachment.
        setAttachment(null);
        setAttachmentUrl(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="create-request-page">

            <div className="create-request-heading">
                <h1>Create New Request</h1>
                <p>Submit an IT incident or request for assistance.</p>
            </div>

            <form className="request-form-card" onSubmit={handleSubmit}>

                <h2>Request Information</h2>

                {formError && (
                    <div className="form-error">
                        {formError}
                    </div>
                )}

                {submissionSuccess && (
                    <div className="form-success">
                        Request submitted successfully!
                    </div>
                )}

                <div className="form-group">
                    <label>Request Type</label>

                    <div className="request-type-options">

                        <button
                            type="button"
                            className={`request-type-btn ${requestType === 'Incident' ? 'active' : ''}`}
                            onClick={() => setRequestType('Incident')}
                        >
                            <h3>Incident</h3>
                            <p>Report an IT issue</p>
                        </button>

                        <button
                            type="button"
                            className={`request-type-btn ${requestType === 'Service Request' ? 'active' : ''}`}
                            onClick={() => setRequestType('Service Request')}
                        >
                            <h3>Service Request</h3>
                            <p>Request an IT service</p>
                        </button>

                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category</label>

                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Select a category</option>
                        <option value="Hardware">Hardware</option>
                        <option value="Software">Software</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                {/* Subject */}
                <div className="form-group">
                    <label htmlFor="subject">Subject</label>

                    <input
                        type="text"
                        id="subject"
                        placeholder="Enter a brief subject for your request"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                </div>

                {/* Description */}
                <div className="form-group">
                    <label htmlFor="description">Description</label>

                    <textarea
                        id="description"
                        placeholder="Describe your issue or request in detail..."
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                {/* Priority */}
                <div className="form-group">
                    <label htmlFor="priority">Priority</label>

                    <select
                        id="priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="Select">Select</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="Critical">Critical</option>
                    </select>
                </div>

                {/* Attachment */}
                <div className="form-group">
                    <label htmlFor="attachment">Attachment (Optional)</label>

                    <input
                        type="file"
                        id="attachment"
                        ref={fileInputRef}
                        onChange={handleAttachmentChange}
                    />

                    {attachment && (
                        <div className="attachment-preview">
                            <span>{attachment.name}</span>

                            <div className="attachment-actions">
                                <a
                                    href={attachmentUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View
                                </a>

                                <button
                                    type="button"
                                    onClick={handleRemoveAttachment}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Form Actions */}
                <div className="form-actions">
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => navigate('/employee')}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        Submit Request
                    </button>
                </div>

            </form>

        </div>
    );
}

export default CreateRequest;