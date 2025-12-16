import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  const destinations = [
    {
      name: "Malaysia",
      image: "/images/scenic_malaysia_petronas_1764800350735.png",
      desc: "Experience the vibrant culture and modern marvels of Malaysia."
    },
    {
      name: "Thailand",
      image: "/images/scenic_thailand_beach_1764800367278.png",
      desc: "Relax on pristine beaches and explore ancient temples."
    },
    {
      name: "Singapore",
      image: "/images/scenic_singapore_gardens_1764800384231.png",
      desc: "Discover a futuristic city in a garden."
    },
    {
      name: "Vietnam",
      image: "/images/scenic_vietnam_halong_1764800398969.png",
      desc: "Cruise through the emerald waters of Ha Long Bay."
    },
    {
      name: "Indonesia",
      image: "/images/scenic_indonesia_bali_1764800416413.png",
      desc: "Find your zen in the lush landscapes of Bali."
    }
  ];

  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <Image
            src="/images/scenic_malaysia_petronas_1764800350735.png"
            alt="Hero Background"
            fill
            priority
            style={{ objectFit: "cover" }}
          />
          <div className={styles.overlay}></div>
        </div>
        <div className={`container ${styles.heroContent}`}>
          <h1 className="animate-fade-in">Discover the Jewel of <br /> <span className="text-secondary">Southeast Asia</span></h1>
          <p className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Premium bus services and curated travel experiences across Malaysia and beyond.
          </p>
          <div className={`${styles.heroButtons} animate-fade-in`} style={{ animationDelay: "0.4s" }}>
            <a href="#destinations" className="btn btn-primary">Explore Destinations</a>
            <a href="#transportation" className="btn" style={{
              backgroundColor: "rgba(15, 23, 42, 0.8)",
              border: "2px solid var(--color-secondary)",
              color: "var(--color-secondary)"
            }}>Bus Services</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`section ${styles.services}`}>
        <div className="container">
          <div className="text-center mb-lg">
            <h2 className="mb-sm">Our Premium Services</h2>
            <p className="text-muted">Tailored travel solutions for every journey.</p>
          </div>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🚌</div>
              <h3>Luxury Bus Travel</h3>
              <p>Travel in comfort with our fleet of modern, double-decker buses equipped with premium amenities.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🗺️</div>
              <h3>Curated Tours</h3>
              <p>Expertly planned itineraries covering the best spots in Southeast Asia.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>✨</div>
              <h3>Private Charters</h3>
              <p>Exclusive bus charters for corporate events, weddings, and private groups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Transportation Section */}
      <section id="transportation" className={`section ${styles.transportation}`}>
        <div className="container">
          <div className={styles.transportationContent}>
            <div className={styles.transportationText}>
              <h2 className="mb-md">Travel in Ultimate Comfort</h2>
              <p className="mb-md">
                Our fleet of luxury buses redefines road travel in Malaysia.
                Experience spacious reclining seats, onboard entertainment, and complimentary refreshments.
              </p>
              <ul className={styles.featuresList}>
                <li>✓ Super VIP Seats with Massage Function</li>
                <li>✓ High-speed Onboard Wi-Fi</li>
                <li>✓ Personal Entertainment Screens</li>
                <li>✓ Complimentary Snacks & Coffee</li>
              </ul>
              <a href="#book" className="btn btn-primary mt-md">Book Your Seat</a>
            </div>
            <div className={styles.transportationImage}>
              <Image
                src="/images/luxury_tour_bus_malaysia_1764800335107.png"
                alt="Luxury Tour Bus"
                width={800}
                height={600}
                className={styles.roundedImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className={`section ${styles.destinations}`}>
        <div className="container">
          <div className="text-center mb-lg">
            <h2 className="mb-sm">Explore Southeast Asia</h2>
            <p className="text-muted">From vibrant cities to serene beaches, we take you there.</p>
          </div>
          <div className={styles.destinationsGrid}>
            {destinations.map((dest, index) => (
              <div key={index} className={styles.destinationCard}>
                <div className={styles.destinationImageWrapper}>
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    style={{ objectFit: "cover" }}
                    className={styles.destinationImage}
                  />
                </div>
                <div className={styles.destinationContent}>
                  <h3>{dest.name}</h3>
                  <p>{dest.desc}</p>
                  <a href="#" className={styles.destinationLink}>View Packages →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
