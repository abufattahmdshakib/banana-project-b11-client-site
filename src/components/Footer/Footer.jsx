import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="bg-green-800 text-white py-10 px-6 mt-12">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Branding */}
                <div>
                     <Link to="/" className="text-4xl font-bold">🌱 Banana</Link>
                    <p className="text-white mt-4">The core spirit of protecting nature and creating a livable planet for future generations.</p>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-2xl font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="https://policies.google.com/terms?hl=en-US" target="_blank" className="hover:text-white font-medium">Terms of Service</a></li>
                        <li><a href="https://policies.google.com/privacy?hl=en-US" target="_blank" className="hover:text-white font-medium">Privacy Policy</a></li>
                        <li><a href="https://developer.wordpress.org/" target="_blank" className="hover:text-white font-medium">Developer Resources</a></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-2xl font-semibold mb-3">Follow Us</h3>
                    <div className="flex space-x-4 text-gray-300">
                        <a href="https://en.wikipedia.org/wiki/Facebook" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaFacebook size={24} /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaTwitter size={24} /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaInstagram size={24} /></a>
                        <a href="https://www.github.careers/careers-home" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaGithub size={24} /></a>
                    </div>
                </div>
            </div>

            <div className="text-center text-black text-sm mt-10">
                &copy; {new Date().getFullYear()} Banana. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
