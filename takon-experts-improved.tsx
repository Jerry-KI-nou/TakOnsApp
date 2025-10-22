import React, { useState, useMemo, useCallback } from 'react';

// Custom Search icon
const SearchIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// Custom Button component
const CustomButton = ({ children, className = "", onClick, disabled = false, ariaLabel }) => (
  <button
    className={`
      inline-flex items-center justify-center whitespace-nowrap
      rounded-full text-sm font-medium transition-all duration-200
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
      disabled:pointer-events-none disabled:opacity-50
      h-10 px-6 py-2
      shadow-md hover:shadow-lg active:scale-95
      ${className}
    `}
    onClick={onClick}
    disabled={disabled}
    aria-label={ariaLabel}
  >
    {children}
  </button>
);

// Custom Input component
const CustomInput = ({ value, onChange, placeholder, className = "", ariaLabel }) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    aria-label={ariaLabel}
    className={`
      flex h-12 w-full rounded-full border bg-white px-6 py-2 text-base
      placeholder:text-gray-400 focus-visible:outline-none
      focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2
      disabled:cursor-not-allowed disabled:opacity-50
      transition-all duration-200
      ${className}
    `}
  />
);

// Custom Card components
const CustomCard = ({ children, className = "" }) => (
  <div className={`rounded-3xl border-2 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-amber-400 ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children }) => (
  <div className="flex flex-col space-y-1.5 p-6 pb-4">
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-2xl font-bold leading-none tracking-tight ${className}`}>
    {children}
  </h3>
);

const CardContent = ({ children }) => (
  <div className="p-6 pt-0">
    {children}
  </div>
);

// Expert data
const expertData = [
  {
    id: 1,
    name: 'Dr. Anika van Wyk',
    field: 'Sielkunde',
    desc: 'Spesialis in trauma en motivering',
    email: 'anika@takon.co.za'
  },
  {
    id: 2,
    name: 'Prof. Themba Nkosi',
    field: 'Ekonomie',
    desc: 'Kundige in ontwikkeling en entrepreneurskap',
    email: 'themba@takon.co.za'
  },
  {
    id: 3,
    name: 'Lerato Mokoena',
    field: 'Kommunikasie',
    desc: 'Praktiese leiding in besigheidskommunikasie',
    email: 'lerato@takon.co.za'
  }
];

export default function App() {
  const [search, setSearch] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  // Memoized filtering for performance
  const filteredExperts = useMemo(() => {
    const searchTerm = activeSearch.toLowerCase().trim();
    if (!searchTerm) return expertData;
    
    return expertData.filter(expert =>
      expert.name.toLowerCase().includes(searchTerm) ||
      expert.field.toLowerCase().includes(searchTerm) ||
      expert.desc.toLowerCase().includes(searchTerm)
    );
  }, [activeSearch]);

  // Handle search button click
  const handleSearch = useCallback(() => {
    setActiveSearch(search);
  }, [search]);

  // Handle Enter key in search input
  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }, [handleSearch]);

  // Handle contact button click
  const handleContact = useCallback((expert) => {
    alert(`Kontak ${expert.name} by ${expert.email}`);
  }, []);

  // Handle become expert button
  const handleBecomeExpert = useCallback(() => {
    alert('Dankie vir jou belangstelling! Ons sal binnekort kontak maak.');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-amber-50/30 to-white font-sans p-4 sm:p-6">
      {/* HEADER */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-10 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-green-800 mb-4 sm:mb-0 tracking-tight">
          TakOns
        </h1>
        <CustomButton 
          className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 font-semibold shadow-lg"
          onClick={handleBecomeExpert}
          ariaLabel="Registreer as 'n kenner"
        >
          Word 'n Kenner
        </CustomButton>
      </header>

      {/* HERO SECTION */}
      <main className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-gray-800 leading-tight">
          Verbind. Leer. Groei.
        </h2>
        <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Ontdek kundiges, dosente, en professionele persone — en kry persoonlike leiding en raad.
        </p>

        {/* SEARCH BAR */}
        <div className="flex flex-col sm:flex-row items-center gap-3 justify-center px-4">
          <CustomInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Soek kundiges of onderwerpe..."
            className="w-full sm:w-96 border-green-300"
            ariaLabel="Soek na kundiges"
          />
          <CustomButton 
            className="bg-green-700 hover:bg-green-800 text-white w-full sm:w-auto px-8 font-semibold shadow-lg"
            onClick={handleSearch}
            ariaLabel="Soek knoppie"
          >
            <SearchIcon className="w-4 h-4 mr-2" /> Soek
          </CustomButton>
        </div>
        
        {activeSearch && (
          <p className="text-sm text-gray-500 mt-4 font-medium" role="status" aria-live="polite">
            Toon {filteredExperts.length} kundige{filteredExperts.length !== 1 ? 's' : ''} vir <span className="font-semibold italic">"{activeSearch}"</span>
          </p>
        )}
      </main>

      {/* CARDS SECTION */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4" aria-label="Lys van kundiges">
        {filteredExperts.length > 0 ? (
          filteredExperts.map((expert) => (
            <CustomCard key={expert.id}>
              <CardHeader>
                <CardTitle className="text-green-700">{expert.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="inline-block px-4 py-1 text-xs font-bold bg-amber-100 text-amber-800 rounded-full mb-4 uppercase tracking-wider">
                  {expert.field}
                </div>
                <p className="text-gray-700 mb-6 text-base italic leading-relaxed">
                  "{expert.desc}"
                </p>
                <CustomButton 
                  className="bg-green-700 hover:bg-green-800 text-white w-full shadow-md"
                  onClick={() => handleContact(expert)}
                  ariaLabel={`Kontak ${expert.name}`}
                >
                  Kontak
                </CustomButton>
              </CardContent>
            </CustomCard>
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 text-center p-10 bg-gradient-to-br from-gray-50 to-amber-50/50 rounded-3xl border-2 border-amber-300" role="status">
            <p className="text-xl text-gray-600 font-medium">
              Geen kundiges gevind vir <span className="font-semibold italic">"{activeSearch}"</span>. Probeer 'n ander soekterm.
            </p>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="mt-20 text-center text-gray-500 text-sm">
        © 2025 TakOns — 'n netwerk van kennis en groei
      </footer>
    </div>
  );
}