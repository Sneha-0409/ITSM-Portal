
import './HelpSupport.css';

function HelpSupport() {
    return (
        <div className="help-support-page">

            <div className="help-support-heading">
                <h1>Help & Support</h1>
                <p>
                    Find assistance and guidance for using the IT Service Management Portal.
                </p>
            </div>
            
            <div className="support-contact-section">
                <h2>Contact IT Support</h2>
                <p>
                    Reach out to the IT support team for assistance with technical issues
                    and service-related queries.
                </p>

                <div className="support-contact-cards">

                    <div className="support-contact-card">
                        <h3>Phone Support</h3>
                        <p>0120-1234567</p>
                        <span>Available for technical assistance</span>
                    </div>

                    <div className="support-contact-card">
                        <h3>Email Support</h3>
                        <p>itsupport@ncl.co.in</p>
                        <span>For queries and support requests</span>
                    </div>

                </div>
            </div>

            <div className="ticket-guide-section">
                <h2>How to Raise a Ticket</h2>
                <p>Follow these simple steps to report an IT issue.</p>

                <div className="ticket-guide-steps">

                    <div className="ticket-guide-card">
                        <span className="step-number">01</span>
                        <h3>Open Create Request</h3>
                        <p>Navigate to the Create Request section from the sidebar.</p>
                    </div>

                    <div className="ticket-guide-card">
                        <span className="step-number">02</span>
                        <h3>Enter Issue Details</h3>
                        <p>Select the request type, category and provide a clear description.</p>
                    </div>

                    <div className="ticket-guide-card">
                        <span className="step-number">03</span>
                        <h3>Submit Request</h3>
                        <p>Review the information and submit your request.</p>
                    </div>

                    <div className="ticket-guide-card">
                        <span className="step-number">04</span>
                        <h3>Track Your Ticket</h3>
                        <p>Visit My Tickets to monitor the status and progress of your request.</p>
                    </div>

                </div>
            </div>

            <div className="faq-section">
                <h2>Frequently Asked Questions</h2>
                <p>Find answers to common questions about the ITSM Portal.</p>

                <div className="faq-list">

                    <div className="faq-card">
                        <h3>1. How can I check the status of my ticket?</h3>
                        <p>
                            Navigate to My Tickets from the sidebar to view the current
                            status and progress of your submitted tickets.
                        </p>
                    </div>

                    <div className="faq-card">
                        <h3>2. Can I update a submitted ticket?</h3>
                        <p>
                            You can check your ticket details and contact the assigned
                            support team if additional information is required.
                        </p>
                    </div>

                    <div className="faq-card">
                        <h3>3. What should I do if my issue is not resolved?</h3>
                        <p>
                            Contact the concerned IT support team and refer to your
                            ticket ID when requesting further assistance.
                        </p>
                    </div>

                    <div className="faq-card">
                        <h3>4. Where can I find solutions to common IT problems?</h3>
                        <p>
                            Visit the Knowledge Base section for troubleshooting guides
                            and useful IT-related information.
                        </p>
                    </div>

                </div>
            </div>

            <div className="further-help-section">
                <h2>Getting Further Help</h2>
                <p>
                    If your IT issue remains unresolved, follow the appropriate
                    steps to get further assistance.
                </p>

                <div className="further-help-card">
                    <div className="help-step">
                        <span>01</span>
                        <div>
                            <h3>Contact the Assigned Technical Engineer</h3>
                            <p>
                                Reach out to the technical engineer assigned to your ticket
                                for an update on the resolution.
                            </p>
                        </div>
                    </div>

                    <div className="help-step">
                        <span>02</span>
                        <div>
                            <h3>Request Further Assistance</h3>
                            <p>
                                If the issue persists, request further assistance through
                                the designated IT support channel.
                            </p>
                        </div>
                    </div>

                    <div className="help-step">
                        <span>03</span>
                        <div>
                            <h3>Refer to the Ticket ID</h3>
                            <p>
                                Always mention your ticket ID when following up so the
                                support team can track the issue.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HelpSupport;
