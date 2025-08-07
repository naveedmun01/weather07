export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <i className="fas fa-cloud-sun text-primary text-xl"></i>
              <span className="font-bold text-slate-800">WeatherPro</span>
            </div>
            <p className="text-sm text-slate-600">
              Professional weather forecasting with accurate data and beautiful visualizations.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-slate-800 mb-3">Features</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-primary" data-testid="link-current-weather">Current Weather</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-5day-forecast">5-Day Forecast</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-weather-maps">Weather Maps</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-weather-alerts">Weather Alerts</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-slate-800 mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-primary" data-testid="link-about">About Us</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-privacy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-terms">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-contact">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-slate-800 mb-3">Connect</h4>
            <div className="flex space-x-3">
              <a href="#" className="text-slate-400 hover:text-primary" data-testid="link-twitter">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-primary" data-testid="link-facebook">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-primary" data-testid="link-instagram">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-200 mt-8 pt-6 text-center text-sm text-slate-500">
          © 2024 WeatherPro. All rights reserved. | Data provided by OpenWeatherMap
        </div>
      </div>
    </footer>
  );
}
