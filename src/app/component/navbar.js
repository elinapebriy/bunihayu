"use client";
import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar-centered">
      <div className="navbar-inner">
        <div className="logo">BUNIHAYU Forest</div>
        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/room">Room</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/book" className="book-btn">
          Book Now
        </Link>
      </div>
    </header>
  );
}
