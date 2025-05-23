# Project Name :  🍌 Banana – A Gardening Community & Resource Hub

## 🌐 Live Site  
[https://banana.vercel.app](https://banana.vercel.app)

---

## 📘 Project Description  
**Banana** is a vibrant and engaging platform built for gardening enthusiasts to share tips, find local gardeners, ask plant care questions, post or join gardening events, and connect through shared interests like composting, hydroponics, balcony gardening, and more.

Designed with responsiveness, ease of use, and community in mind, Banana helps people grow together—both in knowledge and in greenery.

---

## 🌟 Features

- **User Authentication**  
  Email/password & Google authentication using Firebase, including proper validation and user profile handling.

- **Dynamic Home Page**  
  Includes a responsive banner slider, featured active gardeners, top trending gardening tips, and two custom content sections.

- **Share a Garden Tip (Private Route)**  
  Users can submit gardening tips including title, topic, difficulty, category, and availability. Successfully added tips are stored in MongoDB.

- **Browse Tips Page**  
  Public gardening tips displayed in a table with a "See More" button linking to detailed view. Includes difficulty-level filtering.

- **Tip Details Page (Private Route)**  
  Full view of the selected tip, with a working like button that updates the like count in the database.

- **My Tips Page (Private Route)**  
  Authenticated users can view, update, and delete their own tips with confirmation dialogs and success messages.

- **Explore Gardeners**  
  Displays dynamic gardener profiles including name, age, gender, experience, total shared tips, and more.

- **Dark/Light Mode Toggle**  
  Users can switch between light and dark themes via a toggle button in the navbar.

- **Responsive Design**  
  Optimized for both mobile and desktop with a consistent theme, font, and color palette.

- **Additional Integrations**  
  Smooth animations using React Awesome Reveal and tooltips powered by React Tooltip.

---

## 🧱 Layout Overview

- **Navbar:**  
  Links include Home, Explore Gardeners, Browse Tips, Share a Garden Tip (Private), My Tips (Private), Login/SignUp. Shows user photo and logout on login.

- **Footer:**  
  Contains contact info, terms, and social links in a design that complements the rest of the site.

- **Pages:**  
  - Home  
  - Login / Register  
  - Share a Garden Tip (Private)  
  - Browse Tips + Filter  
  - Tip Details (Private)  
  - My Tips (Private)  
  - Explore Gardeners  
  - Custom 404 Page  
  - Loading Spinner

---

Thank you for exploring **Banana – A Gardening Community & Resource Hub** 🌱
