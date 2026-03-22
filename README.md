# 🛡️ RESQ - Hybrid Disaster Resilience & Rescue Infrastructure

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen.svg)](https://resq-hybrid-disaster-platform.netlify.app/)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/Aayushsharma490/RESQ/graphs/commit-activity)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=flat&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=flat&logo=Firebase&logoColor=white)](https://firebase.google.com/)

**RESQ** is a cutting-edge, hybrid disaster management platform designed to ensure resilient communication and coordination during large-scale emergencies. By combining mesh networks, LoRa gateways, and satellite integration, RESQ provides a robust infrastructure for rescue teams and public safety information dissemination.

---

## 🚀 Live Deployment
Check out the live platform here: **[RESQ Hybrid Disaster Platform](https://resq-hybrid-disaster-platform.netlify.app/)**

---

## 🏗️ System Architecture

```mermaid
graph TD
    User((Public User)) --> |QR Code/Web| PublicPortal[Public Portal]
    Admin((Rescuers/Admin)) --> |Login| Dashboard[Admin Dashboard]

    subgraph "Public Interfaces"
        PublicPortal --> Training[Training Center]
        PublicPortal --> RouteViewer[QR Route Viewer]
        PublicPortal --> TowerDisplay[Tower Public Display]
    end

    subgraph "Control Center (Admin)"
        Dashboard --> MeshNet[Mesh Network Monitor]
        Dashboard --> TowerMon[Tower Monitor]
        Dashboard --> LoRaGate[LoRa Gateway Manager]
        Dashboard --> Alerts[Emergency Broadcasts]
    end

    subgraph "Core Infrastructure"
        LoRaGate <--> MeshNodes[Mesh Infrastructure Nodes]
        MeshNodes <--> Satellite[Satellite Communication]
    end

    subgraph "Data & Analytics"
        Infrastructure[Infrastructure] --> |Real-time Data| Firebase[(Firebase Backend)]
        Firebase --> Dashboard
        Firebase --> PublicPortal
    end
```

---

## ✨ Key Features

- **🌐 Resilient Mesh Network**: Real-time monitoring and visualization of mesh nodes to ensure connectivity even when traditional networks fail.
- **📡 LoRa Gateway Integration**: Manage long-range communication gateways for wide-area disaster coverage.
- **📢 Emergency Broadcast System**: Instantly push alerts and critical safety information across all connected towers and public displays.
- **🗺️ Interactive Disaster Maps**: Leaflet-powered maps showing node status, evacuation routes, and disaster-affected zones.
- **🧑‍🏫 Integrated Training Center**: An educational portal for mock drills, safety awareness, and community education.
- **🖥️ Tower Public Display**: A specialized interface for hardware-integrated towers to provide on-ground information to the public.
- **🔒 Role-Based Access Control (RBAC)**: Secure access for Super Admins, Rescue Teams, and the general public.
- **🌍 Multi-Language Support**: Fully internationalized (i18n) to support diverse communities in times of crisis.

---

## 🛠️ Tech Stack

- **Frontend**: React (v18), Vite
- **Styling**: Tailwind CSS, Framer Motion (Animations)
- **Maps**: Leaflet, React Leaflet
- **Data Flow**: React Flow (Mesh Visualization)
- **Backend**: Firebase (Authentication, Realtime Database)
- **Charts**: Chart.js
- **Internationalization**: i18next
- **State Management**: React Context API

---

## 📦 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Aayushsharma490/RESQ.git
cd RESQ
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Firebase
- Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
- Add your web app config to `src/firebase/config.js` (or follow the provided structure).

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
```

---

## 🔐 Access & Authentication (Development Mode)

The system includes a **Development Fallback** mode for testing without private API keys.

- **Login Path**: `/admin`
- **Roles**:
    - **Super Admin**: Full access to all dashboards and controls.
    - **Rescue Team**: Focused on task assignments and local maps.
    - **Public**: Access to safety status and evacuation routes via `/` or QR codes.

---

## 📂 Project Structure

- `src/components`: UI components (Maps, Layout, Charts).
- `src/pages`: Main application routes (Dashboard, Mesh, Training).
- `src/context`: Auth, Theme, and Location state management.
- `src/hooks`: Custom React hooks for data fetching and UI logic.
- `src/utils`: Helper functions for calculations and formatting.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.
