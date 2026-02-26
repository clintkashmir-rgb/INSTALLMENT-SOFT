# **App Name**: GulzarPay Manager

## Core Features:

- Customer Onboarding & Installment Plan Setup: Allow agents to create new customer accounts with detailed installment plans, including auto-calculated monthly payments, and securely upload customer photos and signatures.
- Installment Payment Recording: Facilitate entry of customer payments, automatically updating remaining balances and logging payment history in a subcollection within Firestore.
- Comprehensive Customer Ledger: Provide a detailed report for each customer showing total invoice, amount paid, remaining balance, and a complete history of payments, with an option to generate a printable statement.
- Automated Installment Reminder System: Utilize Firebase Cloud Messaging to send timely in-app notifications for upcoming and overdue installments based on due dates stored in Firestore.
- Management Dashboard Overview: Present key operational metrics such as total customers, total outstanding amount, and a list of overdue accounts for quick administrative review.
- AI-Powered Reminder Message Tool: A generative AI tool to craft personalized and contextually appropriate reminder messages for customers based on their payment status, integrating details from their account for dispatch.
- Print-Ready Customer Agreement Form: Generate and provide a professional, A4-optimized customer agreement form including all account details, placeholders for photo, and signature lines for new sign-ups.

## Style Guidelines:

- Dark Color Scheme: Dominant use of deep blue, white for primary content cards, and gold as an accent. This conveys a sense of premium financial service.
- Primary color: Deep Prussian Blue (#0F3D99) to signify trust and stability, standing out on a dark background.
- Background color: Subtle Dark Slate Blue (#1F262E) providing a professional and focused ambiance.
- Accent color: Vibrant Gold (#E6B833) to highlight key information, CTAs, and indicate value.
- Headline and body font: 'Inter' (sans-serif) for its modern, clean, and highly readable characteristics across various screen sizes.
- Use clean, contemporary line-art or filled icons that maintain a professional aesthetic and are easily discernible within the dark theme.
- Responsive grid layout optimized for mobile and desktop, featuring collapsible sidebar navigation, and clean card-based UI elements with subtle soft shadows for content separation.
- Implement subtle transition animations for state changes, navigation, and notification alerts to enhance user experience without distraction.