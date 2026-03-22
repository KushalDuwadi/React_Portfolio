import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [time, setTime] = useState(new Date());
  const [uptime, setUptime] = useState(0);
  const [latency] = useState(Math.floor(Math.random() * 30) + 10);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds) => {
    const h = Math.floor(seconds/3600);
    const m = Math.floor((seconds%3600)/60);
    const s = seconds%60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  const navLinks = ["About", "Skills", "Projects", "Contact"];
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({behavior:'smooth'});

  return (
    <motion.header
      initial={{opacity:0,y:-20}}
      animate={{opacity:1,y:0}}
      transition={{duration:0.5}}
      style={{
        position:"fixed", top:0, left:0, right:0,
        zIndex:1000,
        backgroundColor: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,245,255,0.2)" : "1px solid transparent",
        transition: "all 0.3s ease",
        padding:"10px 40px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center"
      }}
    >
      {/* Logo */}
      <a href="#" style={{
        fontSize:"24px", color:"#00f5ff", fontWeight:"800", fontFamily:"monospace",
        textShadow:"0 0 10px rgba(0,245,255,0.5)"
      }}>
        {"<AR />"}
      </a>

      {/* Nav Links */}
      <div style={{display:"flex", gap:"30px"}}>
        {navLinks.map(link => (
          <button
            key={link}
            onClick={() => scrollTo(link.toLowerCase())}
            style={{
              fontSize:"16px", color:"#e0e0e0", fontFamily:"monospace",
              background:"none", border:"none", cursor:"pointer"
            }}
            onMouseEnter={e=>e.target.style.color="#00f5ff"}
            onMouseLeave={e=>e.target.style.color="#e0e0e0"}
          >
            {link}
          </button>
        ))}
      </div>

      {/* Hardware Info */}
      <div style={{
        display:"flex", gap:"20px", fontSize:"11px", color:"#ccc", fontFamily:"monospace",
        alignItems:"center"
      }}>
        <span>SYS_TIME: <span style={{color:"#fff"}}>{time.toLocaleTimeString("en-US",{hour12:false})}</span></span>
        <span>UPTIME: <span style={{color:"#fff"}}>{formatUptime(uptime)}</span></span>
        <span>LATENCY: <span style={{color:"#0ff"}}>{latency}ms</span></span>
      </div>
    </motion.header>
  );
};

export default Header;