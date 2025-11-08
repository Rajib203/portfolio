import React from "react";

function Footer() {
  return (
    <footer className="bg-slate-800 text-gray-300 py-3">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Sk rajib Uddin. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
