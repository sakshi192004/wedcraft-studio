# 💍 WedCraft Studio – Wedding Invitation Website

A beautiful, elegant, and responsive digital wedding invitation website built using React and Vite. WedCraft Studio helps couples share their wedding celebrations with friends and family through a personalized online invitation.

## ✨ Features

- **Elegant Wedding Design:** Premium wedding-themed UI with beautiful typography, colors, and animations.
- **Responsive Layout:** Compatible with desktop, tablet, and mobile devices.
- **Couple Introduction:** Personalized bride and groom details with their love story.
- **Live Wedding Countdown:** Displays the remaining days, hours, minutes, and seconds until the wedding.
- **Wedding Events:** Displays details of Mehndi, Haldi, Sangeet, and Wedding ceremonies.
- **Photo Gallery:** Showcases wedding memories and photographs.
- **Venue Details:** Displays wedding location and Google Maps directions.
- **RSVP System:** Guests can confirm or decline their attendance.
- **RSVP Dashboard:** View guest responses and attendance statistics.
- **CSV Export:** Download RSVP responses as a CSV file.
- **Background Music:** Guests can turn wedding background music ON or OFF.
- **Mobile Navigation:** Easy-to-use navigation for mobile devices.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| CSS3 | Styling and responsive design |
| Lucide React | Icons |
| LocalStorage | Storing RSVP responses |
| Google Fonts | Typography |

## 📂 Project Structure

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

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd wedcraft-studio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🎵 Background Music

The website includes a background music feature.

- Guests can turn the music ON or OFF.
- Music plays in a continuous loop.
- Music can be paused and resumed using the music control button.
- Users must interact with the music button before playback because of browser autoplay restrictions.

## 📩 RSVP Management

Guests can submit their responses through the RSVP form.

The demo application stores RSVP responses in browser LocalStorage.

The admin dashboard provides:
- Total responses
- Attending guests
- Declined responses
- Expected guest count
- CSV export functionality

**Note:** The current RSVP system uses browser LocalStorage. Responses are not synchronized across devices or browsers. A cloud database and secure admin authentication are required for production use.

## 🎨 Customization

The invitation can be personalized by updating:

- Bride and groom names
- Wedding date and time
- Wedding venue and address
- Wedding events
- Couple photographs
- Background music
- Wedding story and invitation messages

## 🔮 Future Enhancements

- Firebase or Supabase database integration
- Secure admin authentication
- Cloud-based RSVP management
- Multiple wedding invitation templates
- Personalized client wedding websites
- Custom domain support
- Payment gateway integration
- WhatsApp invitation sharing

## 👩‍💻 Developer

**WedCraft Studio**

A personalized digital wedding invitation project.

---

Made with ❤️ using React and Vite.