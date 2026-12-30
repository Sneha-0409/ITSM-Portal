import './CreateRequest.css';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

function CreateRequest() {
    const { t } = useTranslation();

    const [requestType, setRequestType] = useState('Incident');
    const [category, setCategory] = useState('');
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Select');

    const [attachment, setAttachment] = useState(null);
    const [attachmentUrl, setAttachmentUrl] = useState(null);

    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const [formError, setFormError] = useState('');
    const [submissionSuccess, setSubmissionSuccess] = useState(false);
    const [createdTicketId, setCreatedTicketId] = useState(null);

    const fileInputRef = useRef(null);

    useEffect(() => {
        return () => {
            if (attachmentUrl) {
                URL.revokeObjectURL(attachmentUrl);
            }
        };
    }, [attachmentUrl]);

    useEffect(() => {
        if (!submissionSuccess) return;

        const timer = setTimeout(() => {
            setSubmissionSuccess(false);
            setCreatedTicketId(null);
        }, 5000);

        return () => clearTimeout(timer);
    }, [submissionSuccess]);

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

    const handleSubmit = async (e) => {
        e.preventDefault();

        setFormError('');
        setSubmissionSuccess(false);

        if (!currentUser || currentUser.role !== 'Employee') {
            setFormError(t('employee.loginRequired'));
            return;
        }

        if (
            !category ||
            !subject.trim() ||
            !description.trim() ||
            priority === 'Select'
        ) {
            setFormError(t('employee.fillRequiredFields'));
            return;
        }

        try {
            const token = localStorage.getItem('authToken');

            if (!token) {
                setFormError(t('employee.loginRequired'));
                return;
            }

            const response = await axios.post(
                'http://localhost:3000/api/tickets',
                {
                    subject: subject.trim(),
                    description: description.trim(),
                    category: category.toUpperCase(),
                    priority: priority.toUpperCase()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const newTicket = response.data.ticket;

            setCreatedTicketId(newTicket.id);
            setSubmissionSuccess(true);

            setRequestType('Incident');
            setCategory('');
            setSubject('');
            setDescription('');
            setPriority('Select');
            setAttachment(null);

            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }

        } catch (error) {
            console.error('Ticket creation failed:', error);

            setFormError(
                error.response?.data?.message ||
                t('employee.submitFailed')
            );
        }
    };

    return (
        <div className="create-request-page">

            <div className="create-request-heading">
                <h1>{t('employee.createNewRequest')}</h1>
                <p>{t('employee.requestPageSubtitle')}</p>
            </div>

            <form className="request-form-card" onSubmit={handleSubmit}>

                <h2>{t('employee.requestInformation')}</h2>

                {formError && (
                    <div className="form-error">
                        {formError}
                    </div>
                )}

                {submissionSuccess && (
                    <div className="form-success">
                        <div>
                            {t('employee.requestSubmitted')}
                        </div>

                        <button
                            type="button"
                            className="view-ticket-btn"
                            onClick={() => navigate(`/my-tickets/${createdTicketId}`)}
                        >
                            View Ticket →
                        </button>
                    </div>
                )}

                <div className="form-group">
                    <label>{t('employee.requestType')}</label>

                    <div className="request-type-options">

                        <button
                            type="button"
                            className={`request-type-btn ${requestType === 'Incident' ? 'active' : ''}`}
                            onClick={() => setRequestType('Incident')}
                        >
                            <h3>{t('employee.incident')}</h3>
                            <p>{t('employee.reportITIssue')}</p>
                        </button>

                        <button
                            type="button"
                            className={`request-type-btn ${requestType === 'Service Request' ? 'active' : ''}`}
                            onClick={() => setRequestType('Service Request')}
                        >
                            <h3>{t('employee.serviceRequest')}</h3>
                            <p>{t('employee.requestITService')}</p>
                        </button>

                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="category">
                        {t('common.category')}
                    </label>

                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">
                            {t('employee.selectCategory')}
                        </option>
                        <option value="Hardware">
                            {t('common.hardware')}
                        </option>
                        <option value="Software">
                            {t('common.software')}
                        </option>
                        <option value="Others">
                            {t('common.others')}
                        </option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="subject">
                        {t('employee.subject')}
                    </label>

                    <input
                        type="text"
                        id="subject"
                        placeholder={t('employee.subjectPlaceholder')}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">
                        {t('employee.description')}
                    </label>

                    <textarea
                        id="description"
                        placeholder={t('employee.descriptionPlaceholder')}
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="priority">
                        {t('common.priority')} *
                    </label>

                    <select
                        id="priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        required
                    >
                        <option value="Select">
                            {t('employee.selectPriority')}
                        </option>
                        <option value="Low">{t('common.low')}</option>
                        <option value="Medium">{t('common.medium')}</option>
                        <option value="Critical">{t('common.critical')}</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="attachment">
                        {t('employee.attachmentOptional')}
                    </label>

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
                                    {t('common.view')}
                                </a>

                                <button
                                    type="button"
                                    onClick={handleRemoveAttachment}
                                >
                                    {t('common.remove')}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => navigate('/employee')}
                    >
                        {t('common.cancel')}
                    </button>

                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        {t('employee.submitRequest')}
                    </button>

                </div>

            </form>

        </div>
    );
}

export default CreateRequest;
