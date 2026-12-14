# 💍 WedCraft Studio

### Create Beautiful Memories with Personalized Digital Wedding Invitations

WedCraft Studio is a modern and responsive wedding invitation website built using React.js and Vite. It provides couples with an elegant digital platform to share their wedding celebrations, introduce their love story, showcase photographs, display wedding events, and collect guest attendance confirmations through an RSVP system.

The project aims to make wedding invitations more interactive, personalized, and accessible.

---

## ✨ Features

### 1. Elegant Home Page
- Premium wedding invitation design.
- Bride and Groom names.
- Wedding date and location.
- Responsive navigation bar.

### 2. Couple Introduction
- Couple introduction section.
- Beautiful typography.
- Personalized wedding story.

### 3. Live Wedding Countdown
- Days countdown.
- Hours countdown.
- Minutes countdown.
- Seconds countdown.

### 4. Wedding Events
- Mehndi Ceremony.
- Haldi Ceremony.
- Sangeet Ceremony.
- Wedding Ceremony.
- Event dates, timings, and locations.

### 5. Wedding Photo Gallery
- Beautiful wedding photographs.
- Responsive gallery layout.
- Interactive hover effects.

### 6. Venue & Location
- Wedding venue details.
- Address information.
- Google Maps integration.
- Get Directions functionality.

### 7. RSVP System
Guests can confirm their attendance through an interactive form.

The RSVP form collects:
- Full Name
- Mobile Number
- Attendance Status
- Number of Guests
- Optional Message

### 8. Admin Dashboard
- View total RSVP responses.
- View attending guests.
- View declined responses.
- Calculate expected guest count.
- View guest details.
- Export guest responses as CSV.

### 9. Responsive Design
- Desktop-friendly interface.
- Mobile-friendly layout.
- Responsive navigation.
- Modern UI components.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website Structure |
| CSS3 | Styling and Responsive Design |
| JavaScript | Website Functionality |
| React.js | Frontend Development |
| Vite | Development and Build Tool |
| Lucide React | Icons |
| LocalStorage | Demo RSVP Data Storage |
| Git & GitHub | Version Control |

---

## 📂 Project Structure

```text
wedcraft-studio/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Visual Studio Code
- Git

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Project

```bash
cd wedcraft-studio
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Visit:

```text
http://localhost:5173/
```

---

## 🎨 Customization

The website can be customized for different couples.

You can change:

- Bride and Groom names.
- Wedding date.
- Wedding venue.
- Wedding events.
- Couple photographs.
- Wedding invitation content.
- Theme and styling.

The main wedding information and sample event data can be edited in `src/App.jsx`.

---

## 💾 RSVP Data Storage

Currently, the RSVP system uses browser LocalStorage.

This allows submitted responses to be saved and viewed through the demo admin dashboard in the same browser.

**Current limitations:**
- Data is stored locally in the browser.
- Responses are not synchronized across devices.
- The demo admin dashboard does not have secure authentication.
- Clearing browser storage can remove saved responses.

Future development will include cloud database integration, secure admin authentication, and separate data management for individual wedding clients.

---

## 🚀 Future Enhancements

Planned improvements include:

- Firebase / Supabase database integration.
- Secure Admin Authentication.
- Multiple Wedding Website Templates.
- Individual Client Dashboards.
- Custom Wedding Website URLs.
- Background Wedding Music.
- WhatsApp RSVP Notifications.
- Guest Management System.
- Advanced Wedding Theme Customization.
- Payment Integration.
- Custom Domain Support.

---

## 🎯 Project Objective

The main objective of WedCraft Studio is to develop a customizable digital wedding invitation platform that helps couples share their special moments through beautiful, interactive, and personalized websites.

It also aims to provide a reusable foundation for offering customized wedding website development services.

---

## 👩‍💻 Developer

**Developed by:** Sakshi Mishra

**Project:** WedCraft Studio

---

### ❤️ Made with Love

*Every wedding has a beautiful story. Let's give yours a beautiful website.*