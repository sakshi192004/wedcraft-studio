# 💍 WedCraft Studio – Digital Wedding Invitation Website

**WedCraft Studio** is a modern, elegant, and responsive digital wedding invitation website developed to make wedding invitations more beautiful, interactive, and accessible.

The project provides a personalized online wedding invitation experience where couples can share their special moments, wedding schedules, venue information, photographs, and other celebration details with friends and family.

Unlike traditional paper invitations, this digital invitation allows guests to explore wedding information through a single website and conveniently submit their attendance responses using an online RSVP form.

---

## 📌 Table of Contents

1. Project Overview
2. Problem Statement
3. Project Objectives
4. Key Features
5. Technology Stack
6. Project Architecture
7. Folder Structure
8. Website Sections
9. RSVP Management System
10. Background Music Functionality
11. Installation and Setup
12. Running the Project
13. Customization Guide
14. Current Limitations
15. Future Enhancements
16. Screenshots
17. Author

---

## 1. Project Overview

WedCraft Studio is a frontend-based digital wedding invitation application built using React.js and Vite.

The website demonstrates how wedding invitations can be transformed into interactive digital experiences.

It includes a premium wedding-themed interface with elegant typography, decorative elements, responsive layouts, wedding event information, a countdown timer, a photo gallery, venue directions, and an RSVP management interface.

The application is designed with customization in mind so that wedding-specific information can be modified according to individual requirements.

**Project Type:** Frontend Web Application

**Application Category:** Digital Wedding Invitation

**Development Approach:** Component-based React application

---

## 2. Problem Statement

Traditional wedding invitations are generally distributed in printed form. Although they are widely used, they have certain limitations:

- Printing and distribution involve additional costs.
- Sharing invitations with distant relatives and friends can be inconvenient.
- Updating wedding schedules or venue details after printing is difficult.
- Collecting guest attendance confirmations manually can be time-consuming.
- Traditional invitations provide limited interactive experiences.

WedCraft Studio aims to demonstrate a digital alternative that makes wedding invitations more interactive, shareable, and convenient.

---

## 3. Project Objectives

The primary objectives of this project are:

- To develop an elegant and user-friendly digital wedding invitation.
- To provide a responsive experience across different screen sizes.
- To display important wedding information in an organized manner.
- To provide a live countdown to the wedding day.
- To showcase wedding photographs through a gallery.
- To integrate Google Maps directions for the wedding venue.
- To allow guests to submit attendance confirmations.
- To provide a basic dashboard for viewing RSVP responses.
- To introduce background music controls for an enhanced invitation experience.
- To build a foundation for future personalized wedding website services.

---

## 4. Key Features

### 4.1 Elegant Wedding Homepage

- Premium wedding-inspired design.
- Bride and groom names.
- Wedding date and location.
- Decorative elements and typography.
- Invitation message for guests.

### 4.2 Live Wedding Countdown

Displays the remaining time until the wedding ceremony.

The countdown includes:

- Days
- Hours
- Minutes
- Seconds

The countdown updates automatically every second.

### 4.3 Couple Story Section

Provides a dedicated section for introducing the couple and sharing their relationship story.

### 4.4 Wedding Events Section

Displays important wedding ceremonies and their details.

Example events:

- Mehndi Ceremony
- Haldi Ceremony
- Sangeet Ceremony
- Wedding Ceremony

Each event includes its date, time, venue, and description.

### 4.5 Wedding Photo Gallery

- Displays wedding-themed photographs.
- Responsive image layout.
- Supports visual storytelling through photographs.

### 4.6 Wedding Venue and Location

- Displays the wedding venue name and address.
- Provides wedding date and ceremony information.
- Includes a Google Maps direction link.

### 4.7 RSVP System

Guests can submit their attendance responses through an interactive form.

The RSVP form collects:

- Guest name
- Mobile number
- Attendance confirmation
- Number of guests
- Optional message

### 4.8 RSVP Admin Dashboard

A basic dashboard allows users to view submitted RSVP responses.

It displays:

- Total responses
- Number of attending guests
- Number of declined responses
- Expected guest count

The dashboard also supports CSV export for downloading RSVP information.

### 4.9 Background Music

The website includes a background music control.

Features include:

- Music ON/OFF button.
- Play and pause functionality.
- Continuous playback using loop mode.
- Music playback controlled by the guest.

Music playback requires user interaction because modern browsers restrict automatic audio playback.

---

## 5. Technology Stack

The following technologies and tools are used in this project:

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| JavaScript | Application logic and interactivity |
| Vite | Development environment and build tool |
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| Lucide React | Icon library |
| Browser LocalStorage | Local RSVP data storage |
| Google Fonts | Typography |

### Development Tools

- Visual Studio Code
- Node.js
- npm
- Git
- GitHub

---

## 6. Project Architecture

The project follows a frontend-based React architecture.

### Application Flow

1. The browser loads the main HTML document.
2. The React application initializes through `main.jsx`.
3. The main `App.jsx` component renders the wedding invitation interface.
4. CSS styles define the visual appearance and responsive layout.
5. React state manages interactive elements such as menus, RSVP forms, and music controls.
6. LocalStorage stores RSVP responses within the current browser.

### Architecture Overview

```text
              User / Guest
                    |
                    v
             Web Browser
                    |
                    v
               index.html
                    |
                    v
                main.jsx
                    |
                    v
                 App.jsx
                    |
          ---------------------
          |         |         |
          v         v         v
       Sections   RSVP     Music
          |         |         |
          v         v         v
       Wedding   Local     Audio
       Details  Storage   Playback
```

---

## 7. Folder Structure

```text
wedcraft-studio/
│
├── public/
│   └── music/
│       └── wedding-music.mp3
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

### Important Files

**App.jsx**
- Contains the main application interface.
- Implements wedding sections and interactive functionality.
- Manages RSVP form and dashboard states.
- Controls background music playback.

**main.jsx**
- Entry point of the React application.
- Initializes and renders the main application component.

**styles.css**
- Contains application styling.
- Defines layouts, colors, typography, and responsive behavior.

**index.html**
- Provides the main HTML document.

**package.json**
- Contains project dependencies and development scripts.

**public/music/**
- Stores the background music audio file.

---

## 8. Website Sections

The application contains the following major sections:

| Section | Description |
|---|---|
| Homepage | Wedding invitation and couple introduction |
| Navigation Bar | Navigation between website sections |
| Our Story | Introduction to the couple |
| Countdown | Remaining time until the wedding |
| Celebration | Wedding event details |
| Gallery | Wedding photographs |
| Venue | Wedding location and directions |
| RSVP | Guest attendance confirmation |
| Admin Dashboard | Basic RSVP response management |
| Footer | Couple information and branding |

---

## 9. RSVP Management System

The RSVP system allows guests to communicate their attendance status.

### Guest Workflow

1. Guest opens the wedding invitation.
2. Guest clicks the RSVP button.
3. The RSVP form appears.
4. Guest enters their details.
5. Guest selects whether they will attend.
6. Guest submits the form.
7. The response is stored in browser LocalStorage.
8. The dashboard displays the saved responses.

### Data Storage

The current implementation uses browser LocalStorage with the following key:

`wedcraft-rsvps`

The stored information includes guest details, attendance status, guest count, message, and submission time.

**Important:** This is a demonstration implementation. Data is stored locally in the browser and is not synchronized across different devices or browsers.

---

## 10. Background Music Functionality

WedCraft Studio includes a background music feature to create a more engaging digital invitation experience.

The music is stored in the project's public directory.

Audio file location:

`public/music/wedding-music.mp3`

### Functionality

- Guests can start music using the Music ON button.
- Guests can pause music using the Music OFF button.
- Music can play continuously through loop mode.
- The playback state is managed using React state and an audio reference.

### Browser Compatibility

Browsers may prevent automatic audio playback without user interaction. Therefore, guests need to click the music control to start playback.

---

## 11. Installation and Setup

Follow the instructions below to run the application locally.

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project

```bash
cd wedcraft-studio
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local development URL displayed in the terminal.

By default, Vite generally uses:

`http://localhost:5173/`

---

## 12. Customization Guide

The wedding invitation can be personalized by modifying the existing project files.

### Couple Information

Update the wedding object in `App.jsx` to change:

- Bride name
- Groom name
- Wedding date
- Wedding venue
- Address
- Google Maps location

### Wedding Events

Modify the events array to update:

- Ceremony names
- Event dates
- Event timings
- Event locations
- Event descriptions

### Photographs

Replace the existing image URLs in the photos array with the desired wedding photographs.

### Background Music

Replace the audio file inside:

`public/music/wedding-music.mp3`

Keep the filename unchanged unless you also update the audio source in `App.jsx`.

### Website Styling

Modify `styles.css` to customize:

- Colors
- Fonts
- Backgrounds
- Spacing
- Layout
- Responsive design

---

## 13. Current Limitations

The current version is a frontend demonstration and has some limitations:

- RSVP responses are stored only in browser LocalStorage.
- There is no cloud database integration.
- The admin dashboard does not have secure authentication.
- RSVP data is not shared across multiple devices.
- The wedding information is currently maintained through code customization.
- The application does not yet provide a complete multi-client management system.

The current version should not be used to collect real guest information for production without implementing appropriate backend services, authentication, and data protection.

---

## 14. Future Enhancements

The project can be extended with the following features:

### Backend Development
- Node.js and Express.js backend.
- Database integration using MongoDB, PostgreSQL, or Firebase.
- Cloud-based RSVP storage.
- Secure API development.

### Admin Management
- Secure admin login.
- Wedding information management.
- Guest list management.
- RSVP analytics and reporting.

### Business Features
- Multiple wedding invitation templates.
- Customer-specific wedding websites.
- Personalized website URLs.
- Custom domain integration.
- Pricing and subscription plans.
- Online payment integration.

### Additional Features
- WhatsApp invitation sharing.
- QR code invitations.
- Digital wedding cards.
- Photo and video uploads.
- Guest notifications.
- Multilingual support.
- Advanced animations and transitions.

---

## 15. Screenshots

Add screenshots of the completed application here to demonstrate its interface.

Suggested screenshots:

- Wedding Homepage
- Couple Story Section
- Countdown Section
- Wedding Events
- Photo Gallery
- RSVP Form
- RSVP Dashboard
- Music ON/OFF Control

Example:

```md
![Wedding Homepage](screenshots/homepage.png)
```

---

## 16. Project Status

**Current Status:** Frontend Development / Demo Version

The current version demonstrates the main digital wedding invitation experience, including interactive wedding sections, RSVP functionality, a basic dashboard, and background music controls.

Further development is planned to make the application more scalable and suitable for real-world personalized wedding invitation services.

---

## 17. Author

**WedCraft Studio**

Digital Wedding Invitation Website

Developed with ❤️ using React.js and Vite.

---

### License

This project is intended for learning, demonstration, and further development. Add an appropriate open-source license before permitting external reuse.