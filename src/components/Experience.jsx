import React from "react";
import { useState } from "react";
const Experience = () => {
  const [Experience] = useState([
    {
      company: "Freelance Web Developer",
      role: "Self-Employed",
      duration: "May 2026 - Present",
      description: [
        "Delivered 4–5 B2B client projects, handling frontend development, responsive design, deployment, and support.",
        "Developed multi-page React.js websites using reusable components and custom Hooks, including the Tanishka Minerals & Chemicals website.",
        "Built and customized WordPress and Shopify websites, including business websites, e-commerce stores, and booking/enquiry flows.",
        "Migrated 2–3 Laravel websites to Hostinger, managing file transfers, database migration, server configuration, and deployment.",
      ],
    },
    {
      company: "Edge Forex Pvt. Ltd.",
      role: "Frontend Developer",
      duration: "Sept 2023 - April 2026",
      description: [
        "Developed and maintained responsive web interfaces for a fintech platform serving 50,000+ monthly users.",
        "Built reusable React.js components and responsive pages for the Nuvogen company website.",
        "Improved Core Web Vitals, achieving 35% better LCP and 40% better CLS through lazy loading, script deferring, and asset optimization",
        "Integrated third-party REST APIs using JavaScript to display real-time market data through custom widgets.",
        "Managed website deployments and hosting environments using Apache and Cloudways, while developing SEO-focused landing pages.",
      ],
    },
    {
      company: "Vizy Print",
      role: "Intern",
      duration: "Jan 2021 - Dec 2022",
      description: [
        "Built responsive web pages using HTML5, CSS3, and JavaScript for multiple client projects.",
        "Customized UI components across 10+ web products, improving cross-browser compatibility.",
      ],
    },
  ]);
  return (
    <div
      id="experience"
      className="flex flex-col justify-center items-center my-14 px-4 md:px-8 max-w-6xl mx-auto"
    >
      <h3 className="text-4xl font-semibold leading-tight tracking-normal my-4 text-center text-gray-900 dark:text-white">
        Work Experience
      </h3>
      <div className="w-full max-w-4xl">
        {Experience.map((experience) => (
          <div
            className="flex flex-col md:flex-row justify-between my-12 gap-4"
            key={experience.company}
          >
            <div className="border-l-2 border-gray-200 dark:border-gray-800 pl-6 relative">
              <h3 className="text-2xl font-semibold leading-tight tracking-normal mb-2 text-gray-900 dark:text-white before:content-[''] before:absolute before:left-[-9px] before:top-2 before:w-4 before:h-4 before:bg-[#4960d4] before:rounded-full">
                {experience.company}
              </h3>
              <h4 className="text-lg theme-color font-semibold mb-2">
                {experience.role}
              </h4>
              <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 dark:text-gray-400 space-y-2 mt-2">
                {experience.description.map((bullet, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-base text-gray-500 dark:text-gray-500 font-medium whitespace-nowrap">
              {experience.duration}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
