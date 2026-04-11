import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">
              <span className="gradient-text">SR</span> Tech Solutions
            </h3>
            <p className="max-w-xs">
              Empowering global enterprises with cutting-edge IT consulting, 
              strategic staffing, and innovative technology solutions.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-blue-500 w-5 h-5 shrink-0" />
                <span>31-106NP, MCR Colony, Badangpet,<br/>Hyderabad, Telangana 500058</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-blue-500 w-5 h-5 shrink-0" />
                <span>+91 76608 18196</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-500 w-5 h-5 shrink-0" />
                <span>pasula.sravanthi123@gmail.com</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>IT Consulting & Strategy</li>
              <li>Talent Acquisition</li>
              <li>Cloud Transformation</li>
              <li>Software Development</li>
              <li>Data Analytics</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} SR Tech Solutions. All rights reserved. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
