# Website settings and enquiries

In the admin area, open Website content and select:

- theme to edit shared page colors.
- studentVoices to edit story titles, videos, thumbnails, order and slide timing.
- enquiryForm to edit labels and topics.
- pagePresentation to edit page headings, images and selected section copy.

University fees are stored in each university's details.fees record. Update them in Universities when a new written schedule is available. The Home, directory and profile pages use the same record.

Enquiries are saved before email delivery. The Enquiries view shows delivery status and allows a retry. Configure SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS and SMTP_FROM in the server environment to enable delivery. The recipient can be edited in Website content → contact. Restart the application after changing environment settings.

Before deploying, back up the production SQLite database and uploads. Install dependencies, build the frontend and restart the Node application using the hosting provider's deployment process. Verify a real email with the site owner using an agreed test recipient.