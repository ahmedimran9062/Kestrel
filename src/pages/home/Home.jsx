import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/ui/button/Button";
import Footer from "../../components/layout/footer/Footer";
import { services } from "../../data/options";
import styles from "./Home.module.css";

export default function Home() {
  const navigate = useNavigate();

  function handleTrack(event) {
    event.preventDefault();
    const id = event.target.trackingId.value.trim().toUpperCase();
    if (!id) return;
    navigate(id ? `/track/${id}` : "/track");
  }
  return (
    <>
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <h1 className={styles.title}>
              <span>Book a parcel.</span>
              <span>Follow it to the door.</span>
            </h1>
            <p className={styles.lead}>
              Standard and express delivery between cities, priced by weight
              before you book.
            </p>

            <form className={styles.quickTrack} onSubmit={handleTrack}>
              <input
                className={styles.quickInput}
                type="text"
                name="trackingId"
                placeholder="Enter tracking ID, e.g. TRK-482910"
              />
              <Button size="large" type="submit">
                Track parcel
              </Button>
            </form>

            <p className={styles.alt}>
              Sending something?{" "}
              <Link to="/dashboard/new">Book a shipment</Link>
            </p>
          </div>
        </section>

        <section className={styles.services}>
          <h2 className={styles.servicesTitle}>Services</h2>

          <div className={styles.grid}>
            {services.map((service) => (
              <div key={service.name} className={styles.service}>
                <h3 className={styles.serviceName}>{service.name}</h3>
                <p className={styles.serviceTime}>{service.time}</p>
                <p className={styles.servicePrice}>{service.price}</p>
                <p className={styles.serviceText}>{service.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
