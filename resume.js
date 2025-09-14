#!/usr/bin/env node

import chalk from "chalk";
import boxen from "boxen";

const heading = chalk.bold.blue;
const section = chalk.bold;
const label = chalk.cyan;

const resume = `
${heading("E Bharati Patra")}
${chalk.gray("Software Engineer | MERN Developer | Odisha, India")}

${section("Work Experience")}
I have been working at Smartbeings Software Innovations since June 2022. 
I built a License Analytics Dashboard from scratch using React, Redux, 
and ApexCharts, turning complex data into clear visuals. 
I also refactored a large part of the old codebase into reusable React 
components, which improved performance by about 25% and made the 
codebase easier to maintain.

${section("Projects")}
${label("AI-Powered Collaborative Python Editor")}  
Built a real-time code editor where multiple users can code together, 
with AI suggesting Python code and Pyodide running it right in the browser.

${label("Uber-like Ride Booking App")}  
Created a real-time ride-hailing system using MERN, Socket.io, and 
Google Maps API, with instant driver-passenger updates.

${label("AI-Powered Job Portal")}  
Developed a job portal that allows candidates to search, apply, and 
attend AI-driven interviews with instant feedback.

${section("Education")}
B.Tech, BPUT (2014 – 2018) — 8.2 CGPA  
Class 12, CHSE (2012 – 2014) — 77%  
Class 10, BSE (2011 – 2012) — 82%

${section("Skills")}
${label("Languages:")} JavaScript (ES6+), TypeScript, Python  
${label("Frontend:")} React, Redux, Next.js, TailwindCSS  
${label("Backend:")} Node.js, Express, REST APIs, GraphQL  
${label("Database:")} MongoDB  
${label("DevOps:")} Docker, Vercel, Netlify  
${label("Tools:")} Git, GitHub, Jira, Postman

${section("Links")}
GitHub: https://github.com/BharatiPatra  
LinkedIn: https://www.linkedin.com/in/ishwa-bharati-521001304  
Portfolio: https://portfolio-bharatipatra11.vercel.app  
Email: ishwabharati.gmail.com  
Phone: +91-7008322282
`;

console.log(
  boxen(resume, {
    padding: 1,
    margin: 1,
    borderColor: "cyan",
    borderStyle: "round",
  })
);
