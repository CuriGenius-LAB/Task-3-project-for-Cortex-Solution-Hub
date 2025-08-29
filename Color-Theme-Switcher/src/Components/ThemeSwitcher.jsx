import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState("light-theme");

  useEffect(() => {
    document.body.classList.remove("light-theme", "dark-theme");

    document.body.classList.add(theme);
  }, [theme]);

  const variants = {
    floating: {
      y: [0, -10, 0],
      scale: [1, 1.02, 1],

      transition: {
        duration: 4,
        ease: [0.42, 0, 0.58, 1],
        repeat: Infinity,
        repeatType: "mirror",
      },
    },

    hover: {
      boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
    },
  };

  return (
    <motion.div
      className={`container ${theme}`}
      variants={variants}
      animate="floating"
      whileHover="hover"
    >
      <h1 className="theme-heading">Efficient Web Development</h1>
      <p className="theme-content">
        Creating efficient web applications involves writing clean, maintainable
        code and ensuring fast load times across devices. Responsive design,
        optimized assets, and accessibility are key factors that improve user
        experience.
      </p>
      <motion.div className="theme-buttons">
        <motion.button
          whileHover={{
            borderColor: "#fbbf24",
            transform: "translateY(-3px)",
          }}
          className="light-btn"
          onClick={() => setTheme("light-theme")}
        >
          Light Theme
        </motion.button>
        <motion.button
        whileHover={{
            borderColor: "#60a5fa",
            transform: "translateY(-3px)",
          }}
          className="dark-btn"
          onClick={() => setTheme("dark-theme")}
        >
          Dark Theme
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default ThemeSwitcher;
