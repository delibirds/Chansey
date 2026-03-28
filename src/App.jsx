import React, { useState, useRef, useEffect } from "react";
import WalletButton from "./components/WalletButton";
import CardTile from "./components/CardTile";
import HeroBanner from "./components/HeroBanner";
import AuctionDetail from "./components/AuctionDetail";
import CreateAuction from "./components/CreateAuction";
import MyWallet from "./components/MyWallet";
import MyAuctions from "./components/MyAuctions";
import { MOCK_CARDS, SOURCES, SORT_OPTIONS } from "./data/mockData";
import "./styles/main.css";

export default function App() {
  const [wallet, setWallet] = useState(null);
  const [view, setView] = useState("home"); // home | detail | create | my
  const [selectedCard, setSelectedCard] = useState(null);
  const [sourceFilter, setSourceFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Ending Soon");
  const [searchQuery, setSearchQuery] = useState("");
  const [myAuctions, setMyAuctions] = useState([]);

  const connectWallet = () => {
    setWallet("0x7a3B...f29E");
  };
  const disconnectWallet = () => setWallet(null);

  const openDetail = (card) => { setSelectedCard(card); setView("detail"); window.scrollTo(0, 0); };
  const goHome = () => { setView("home"); setSelectedCard(null); };

  // Track when user buys spots on a card
  const trackParticipation = (cardId, spots) => {
    setMyAuctions(prev => {
      const existing = prev.find(a => a.cardId === cardId);
      if (existing) {
        return prev.map(a => a.cardId === cardId ? { ...a, spots: [...a.spots, ...spots] } : a);
      }
      return [...prev, { cardId, spots, claimed: false }];
    });
  };

  let filteredCards = MOCK_CARDS.filter(c => sourceFilter === "All" || c.source === sourceFilter);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filteredCards = filteredCards.filter(c => c.name.toLowerCase().includes(q) || c.set.toLowerCase().includes(q));
  }
  filteredCards.sort((a, b) => {
    switch (sortBy) {
      case "Ending Soon": return a.endsAt - b.endsAt;
      case "Most Spots Sold": return b.spotsSold - a.spotsSold;
      case "Price: Low": return a.price - b.price;
      case "Price: High": return b.price - a.price;
      default: return b.id - a.id;
    }
  });

  return (
    <div className="app">

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={goHome}>
          <div className="logo-icon">🥚</div>
          Chansey
        </div>
        <div className="nav-links">
          <button className={`nav-link ${view === "home" ? "active" : ""}`} onClick={goHome}>Auctions</button>
          <button className={`nav-link ${view === "my" ? "active" : ""}`} onClick={() => setView("my")}>
            My Eggs{myAuctions.length > 0 && <span className="nav-badge">{myAuctions.length}</span>}
          </button>
          <button className={`nav-link ${view === "wallet" ? "active" : ""}`} onClick={() => setView("wallet")}>Wallet</button>
          <button className={`nav-link ${view === "create" ? "active" : ""}`} onClick={() => setView("create")}>Create</button>
          <WalletButton wallet={wallet} onConnect={connectWallet} onDisconnect={disconnectWallet} />
        </div>
      </nav>

      {/* VIEWS */}
      {view === "home" && (
        <>
          <HeroBanner onCreateAuction={() => setView("create")} />

          <div id="auctions">
            <div className="filters-bar">
              <input className="search-input" placeholder="Search cards..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              <div className="filter-group">
                {SOURCES.map(s => (
                  <button key={s} className={`filter-btn ${sourceFilter === s ? "active" : ""}`} onClick={() => setSourceFilter(s)}>{s}</button>
                ))}
              </div>
              <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>

            <section className="cards-section">
              <h2>Live Auctions</h2>
              <div className="cards-grid">
                {filteredCards.map(card => <CardTile key={card.id} card={card} onClick={openDetail} />)}
              </div>
            </section>
          </div>
        </>
      )}

      {view === "detail" && selectedCard && (
        <AuctionDetail card={selectedCard} onBack={goHome} wallet={wallet} onConnect={connectWallet} onTrack={trackParticipation} />
      )}

      {view === "my" && (
        <MyAuctions
          myAuctions={myAuctions}
          cards={MOCK_CARDS}
          wallet={wallet}
          onConnect={connectWallet}
          onViewCard={openDetail}
          onClaim={(cardId) => setMyAuctions(prev => prev.map(a => a.cardId === cardId ? { ...a, claimed: true } : a))}
        />
      )}

      {view === "create" && (
        <CreateAuction wallet={wallet} onConnect={connectWallet} onClose={goHome} />
      )}

      {view === "wallet" && (
        <MyWallet
          wallet={wallet}
          onConnect={connectWallet}
          onCreateAuction={(card) => { setView("create"); }}
        />
      )}

      <footer className="footer">
        Chansey — Pokémon NFT Card Auctions · Built for collectors · <a href="#">Terms</a> · <a href="#">Discord</a>
      </footer>
    </div>
  );
}
