# Sanskar Vidya School

Build a complete, professional, fully responsive School Website inspired by the exact visual design and layout of my uploaded reference screenshot of "Sanskar Vidya School".

IMPORTANT: Do not create just a demo or static landing page. Build a fully functional, production-ready website with working frontend, backend, authentication, database and admin dashboard.

1. DESIGN AND VISUAL APPEARANCE

Recreate the visual style of the reference screenshot as closely as possible.

Use this color palette:

Primary Navy Blue: #123B78

Secondary Blue: #1B4384

Golden Yellow: #E9B92E

White: #FFFFFF

Light Background: #F7F8FA

Design requirements:

Premium and professional CBSE school website.

Clean typography and elegant spacing.

Beautiful hover animations and smooth transitions.

Rounded cards with subtle shadows.

Responsive on mobile, tablet and desktop.

Do not use a generic website template.

2. TOP HEADER

Create a thin dark blue top information bar containing:

Phone number

Email address

CBSE affiliation number

Facebook, Instagram and YouTube icons.

Below it, create a white navigation bar containing:

School logo on the left.

School name: Sanskar Vidya.

Home

About Us

Academics (dropdown)

Admissions

Facilities

Notice Board

Gallery

Contact

Apply Now (golden button)

Login (with login icon).

Make the navigation sticky while scrolling.

Every navigation item must open its respective working page or section.

3. HERO SECTION

Create a large, beautiful hero banner matching the reference screenshot.

Requirements:

Full-width school campus/building background photograph.

Dark navy blue transparent overlay.

Decorative educational icons in the background.

Left-aligned text: "WELCOME TO" "Sanskar Vidya" "CBSE Affiliated School | Nursery to XII"

Elegant large serif heading.

Golden yellow subtitle.

Add a beautiful background image with proper cover positioning.

4. STATISTICS CARDS

Create four white floating statistic cards overlapping the bottom of the hero section.

Card 1: 25+ Years of Education

Card 2: 345000+ Students

Card 3: Experienced Faculty

Card 4: 100% Board Results

Use golden icons, subtle shadows, rounded corners and responsive layouts.

IMPORTANT: Make all statistics editable through the admin dashboard. Treat these figures as sample content until verified.

5. HOMEPAGE SECTIONS

Below the hero section, create:

Welcome to Our School

About Our School

Principal's Message

Our Vision and Mission

Academic Programs

School Facilities

Why Choose Us

Latest News and Events

Notice Board

Image Gallery

Student Achievements

Testimonials

Admission Enquiry Form

Contact Section

Professional Footer

Use beautiful school-related images and consistent design.

6. LOGIN SYSTEM (VERY IMPORTANT)

When someone clicks the Login button in the navigation bar, open a separate, professionally designed Login Page.

Login page must contain:

School logo

Email or username field

Password field

Show/Hide Password button

Remember Me checkbox

Forgot Password link

Login button

Create Account option if registration is enabled.

Implement REAL authentication using Supabase Auth.

Do not create fake login functionality.

After successful login:

Redirect the user to their appropriate dashboard.

Keep the user logged in securely.

Allow logout.

Protect private pages.

Display proper error and success messages.

7. DATABASE AND DATA STORAGE

Connect Supabase as the backend database.

All submitted data must actually be stored in the database and remain available after refreshing or reopening the website.

Create database tables for:

Users

User Profiles

Admission Applications

Contact Enquiries

Notice Board

Gallery

Events

Website Settings

Student Records

Use proper database relationships and Row Level Security (RLS).

Never expose secret API keys or admin credentials in frontend code.

8. ADMIN DASHBOARD

Create a separate secure Admin Dashboard.

Only authorized administrators can access it.

Dashboard features:

Overview and statistics.

View registered users.

Add, edit and delete records.

View admission applications.

View contact enquiries.

Manage student information.

Upload and manage gallery images.

Add, edit and delete notices.

Manage events.

Edit homepage statistics.

Update school contact details.

Manage website content.

Search and filter database records.

Export records as CSV.

Logout.

Every CRUD operation must work with the real Supabase database.

9. ADMISSION APPLICATION SYSTEM

When a visitor clicks Apply Now, open a proper Admission Application page.

Create a form with:

Student Name

Father's Name

Mother's Name

Date of Birth

Gender

Class Applying For

Parent Mobile Number

Email Address

Complete Address

Previous School

Upload Student Photograph

Submit Application button.

Validate all fields.

Save applications in Supabase and show a successful submission confirmation.

Admin must be able to view and manage applications from the dashboard.

10. NOTICE BOARD AND GALLERY

Notice Board:

Display notices in beautiful cards.

Show notice title, date and description.

Allow admin to add and delete notices.

Allow document/PDF attachments.

Gallery:

Display school photographs in a modern responsive grid.

Add image preview/lightbox.

Allow admin to upload and delete photographs.

Use Supabase Storage.

11. CONTACT AND WHATSAPP

Create a functional contact form with:

Name

Email

Phone

Subject

Message.

Save every submitted enquiry in the database.

Add a floating WhatsApp chat button at the bottom-left or bottom-right.

Use configurable phone numbers and WhatsApp links.

12. TECHNICAL REQUIREMENTS

Use:

React

TypeScript

Tailwind CSS

Modern component architecture

Supabase Authentication

Supabase PostgreSQL Database

Supabase Storage

React Router

Requirements:

Fully responsive design.

Fast loading.

SEO-friendly pages.

Form validation.

Secure authentication.

Proper error handling.

Loading indicators.

Empty states.

Success notifications.

Mobile-friendly navigation.

Accessible buttons and forms.

13. FUNCTIONALITY TESTING

Before completing the project, verify:

Every navigation link works.

Login button opens the Login Page.

Correct login redirects to the dashboard.

Incorrect login displays an error.

Logout works.

Admission form saves data.

Contact form saves data.

Admin can view saved records.

Admin can edit and delete records.

Gallery uploads work.

Notices appear on the homepage.

Website works on mobile and desktop.

Data remains saved after page refresh.

Do not use fake buttons, placeholder functionality or hardcoded login credentials.

FINAL INSTRUCTION

First create the complete frontend matching the uploaded reference screenshot as closely as possible.

Then implement and connect the backend, authentication, database and admin dashboard.

Do not stop after creating the homepage.

Build the entire working project, fix all errors and make sure all features are connected.

Use realistic school-related placeholder content where information is missing, but make all school details, images, contact information and statistics editable from the admin dashboard.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7dd3b46e-627b-5965-b64d-2406169aa146).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
