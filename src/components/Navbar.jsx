import React from "react";

const menuItems = [
  { title: "What we do", links: ["Overview", "Updates", "Contact"] },
  { title: "How we Serve", links: ["Team", "Careers", "Blog"] },
  { title: "How we engage", links: ["Design", "Development", "Marketing"] },
  { title: "Hire Dev", links: ["Web", "Mobile", "Graphics"] },
  { title: "Company", links: ["Basic", "Premium", "Enterprise"] },
  { title: "Careers", links: ["Help Center", "FAQs", "Contact Us"] },
];

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="https://invozone-backend.s3.us-east-1.amazonaws.com/Group_1000007635_5d52cfc3d8.png"
            alt="Logo"
            className="h-10 w-auto max-w-full align-middle border-none"
          />
        </div>

        {/* Menu Items */}
        <div className="flex items-center space-x-6">
          {menuItems.map((item, index) => (
            <div key={index} className="relative group">
              <button className=" 0 font-semibold border-none focus:outline-none">
                {item.title}
              </button>

              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-2 hidden group-hover:block bg-white rounded  z-50">
                <ul className="py-2 list-none">
                  {item.links.map((link, idx) => (
                    <li key={idx} className="px-4 py-2 cursor-pointer">
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* Contact Us Button */}
          <div>
            <button className="text-gray-700 hover:text-blue-600 font-semibold border-none focus:outline-none">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
