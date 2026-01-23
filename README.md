# Prueba Técnica EDT - Carlos Francisco López Juárez

---

# 🍽️ Melp — Find the Best Restaurants Around You

Melp is a modern **frontend web application** built as a technical challenge to showcase clean UI, solid architecture, and geospatial data handling. The app helps users explore, sort, and discover the **best restaurants in the city**, including smart recommendations based on location and radius.

---

## 🚀 Live Demo

👉 **Deployed on GitHub Pages** (add your link here)

## 📦 Repository

👉 **GitHub Repository** (add your repo link here)

---

## ✨ Features

### ✅ Core Requirements

* 📊 **Beautiful and organized data table** of restaurants
* 🔤 **Sort restaurants alphabetically (A–Z / Z–A)**
* ⭐ **Sort restaurants by rating**
* 📱 **Fully responsive design**
* 🧭 **Client-side pagination** using TanStack Table
* 🌐 **Deployed to GitHub Pages**

---

### 🎁 Bonus 1 — Social Sharing

* 👍 **Like on Facebook** button
* 🔗 **Share restaurant website on Facebook**
* Actions available per restaurant

---

### 🗺️ Bonus 2 — Geospatial Search & Statistics

* 📍 Select a point on the map by clicking
* 📏 Choose a **radius in meters**
* 🔍 Search restaurants inside the selected area
* 📌 Restaurants inside the radius are displayed with **custom markers**

#### 📈 Statistical Insights

For restaurants inside the selected area:

* Total number of restaurants
* Average rating
* Standard deviation of ratings

---

### 🌟 Bonus 3 — Smart Recommendations

* 🧠 Recommend **nearest restaurants** based on:

  * Selected map point
  * Radius
  * Rating range
* Dynamic results without unnecessary requests

---

## 🧩 Architecture Highlights

* 🧠 **Global state management** with Zustand (map state, radius, results, stats)
* 🧭 **Leaflet** for interactive maps and geospatial calculations
* 📦 **TanStack Table** for powerful table features (sorting, pagination)
* 🎨 **shadcn/ui + Tailwind CSS** for clean, accessible UI
* ⚡ **Vite + React + TypeScript** for fast development and type safety

---

## ⚙️ Tech Stack

* **React 18**
* **TypeScript**
* **Vite**
* **React Router** (with lazy loading between pages)
* **Tailwind CSS**
* **shadcn/ui**
* **TanStack Table**
* **Zustand**
* **Leaflet & React-Leaflet**
* **Lucide Icons**
* **Sonner (toast notifications)**

---

## 🧭 Performance & UX

* ⚡ Lazy loading between routes
* 🔔 Toast notifications for user feedback
* 🎯 Controlled search actions (no unnecessary requests)
* 🧼 Clean UI with clear visual hierarchy

---

## 🧪 Data Source

Restaurant data provided via:

* `GET https://recruiting-datasets.s3.us-east-2.amazonaws.com/data_melp.json`

The dataset contains restaurant details including location, contact info, and ratings.

---

## 🧑‍💻 Author

**Carlos López**
Frontend / Fullstack Developer

> Built with ❤️, React, and a lot of coffee ☕

---

## 📌 Notes

* This project focuses on **frontend architecture, UX, and data visualization**
* No backend was required; all computations are handled client-side
* External libraries were used only when they added real value

---

Thank you for reviewing this project 🙌

