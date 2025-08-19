# Contact Form Integration Documentation

## Overview

The contact form has been fully integrated with a backend API using Next.js API routes and Nodemailer for email functionality.

## Features Implemented

### 1. Contact Form Component (`/src/components/landing-page/ContactForm/index.tsx`)

- **State Management**: Form data is managed using React hooks
- **Form Validation**: Required field validation and email format validation
- **Loading States**: Shows "Sending..." during form submission
- **Success/Error Messages**: User feedback for form submission results
- **Responsive Design**: Works on both desktop and mobile devices
- **Form Fields**:
  - First Name (required)
  - Last Name (required)
  - Email (required)
  - Phone Number (optional)
  - Company Name (optional)
  - Message (required)
  - Privacy Policy Agreement (required)

### 2. API Route (`/src/app/api/contact/route.ts`)

- **Email Sending**: Uses Nodemailer with Gmail SMTP
- **Data Validation**: Validates required fields before processing
- **Error Handling**: Proper error responses and logging
- **Email Template**: HTML formatted email with all form data

## Configuration

### Email Settings

- **Service**: Gmail SMTP
- **From Email**: User's email address
- **To Email**: adnan@codeupscale.com
- **Authentication**: Gmail app password

### Required Environment

- Node.js with Next.js 14+
- Nodemailer package
- TypeScript support

## API Endpoint

- **URL**: `/api/contact`
- **Method**: POST
- **Content-Type**: application/json

### Request Body Format

```json
{
  "firstName": "string (required)",
  "lastName": "string (required)",
  "email": "string (required)",
  "phone": "string (optional)",
  "message": "string (required)",
  "companyName": "string (optional)"
}
```

### Response Format

```json
{
  "message": "Email sent successfully"
}
```

## Security Considerations

- Form validation on both client and server side
- Email sanitization
- Rate limiting should be added for production
- Consider using environment variables for email credentials

## Testing

1. Start the development server: `npm run dev`
2. Navigate to the contact form page
3. Fill out the form and submit
4. Check for success/error messages
5. Verify email delivery to adnan@codeupscale.com

## Future Enhancements

- Add reCAPTCHA for spam protection
- Implement rate limiting
- Add email template customization
- Add file attachment support
- Implement form analytics
