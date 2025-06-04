export default function Sidebar() {
  return (
    <aside id="info" className="lg:col-span-1 no-print">
      <div className="sticky top-32 space-y-6">
        <div className="bg-warm-grey border border-gray-200 rounded-lg p-6">
          <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-900">🌤️ Weather in September</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-gray-700">Kraków</p>
              <p className="text-gray-600">High: 19°C (66°F) • Low: 9°C (48°F)</p>
              <p className="text-gray-600">Partly cloudy, occasional rain</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Wrocław</p>
              <p className="text-gray-600">High: 18°C (64°F) • Low: 8°C (46°F)</p>
              <p className="text-gray-600">Cool and comfortable</p>
            </div>
          </div>
        </div>

        <div className="bg-warm-grey border border-gray-200 rounded-lg p-6">
          <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-900">🎒 Packing Essentials</h3>
          <ul className="text-sm space-y-2 text-gray-600">
            <li>• Light jacket or sweater</li>
            <li>• Comfortable walking shoes</li>
            <li>• Light rain jacket/umbrella</li>
            <li>• Layers for varying temperatures</li>
            <li>• Camera for historic sites</li>
            <li>• Portable phone charger</li>
          </ul>
        </div>

        <div className="bg-warm-grey border border-gray-200 rounded-lg p-6">
          <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-900">🏨 Accommodation</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-gray-700">Kraków</p>
              <p className="text-gray-600">
                <a href="https://www.google.com/search?q=Grand+Suite+Stefana+Batorego+5+Kraków" 
                   className="text-sienna hover:text-sienna-dark hover:underline">
                  Grand Suite
                </a>
              </p>
              <p className="text-gray-600">Stefana Batorego 5</p>
              <p className="text-gray-600">Sep 9-13 (Check-in: 14:00)</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Wrocław</p>
              <p className="text-gray-600">
                <a href="https://www.google.com/search?q=Stein+1800+Terrace+Rynek+15+Wrocław" 
                   className="text-sienna hover:text-sienna-dark hover:underline">
                  Stein 1800 | Terrace
                </a>
              </p>
              <p className="text-gray-600">Rynek 15</p>
              <p className="text-gray-600">Sep 13-15 (Check-in: 16:00)</p>
            </div>
          </div>
        </div>

        <div className="bg-warm-grey border border-gray-200 rounded-lg p-6">
          <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-900">🚄 Transport Notes</h3>
          <div className="text-sm space-y-2 text-gray-600">
            <p>• Book <a href="https://www.google.com/search?q=PKP+InterCity+tickets" 
                        className="text-sienna hover:text-sienna-dark hover:underline">PKP InterCity</a> train tickets in advance</p>
            <p>• SKA1 train from airport to city center</p>
            <p>• Trams and buses widely available</p>
            <p>• Uber/Bolt available in both cities</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
