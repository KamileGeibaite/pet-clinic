import { Link } from "react-router-dom";
import Header from "../components/Header";

function Home() {
  return (
    <div className="page">
      <Header />

      <main className="container">
        <section className="hero">
          <div className="hero__content">
            <p className="hero__eyebrow">Trusted veterinary care</p>
            <h1 className="hero__title">Pet Clinic</h1>
            <p className="hero__text">
              We provide caring, professional, and modern veterinary services
              for dogs, cats, and other small pets. Book and manage appointments
              easily in one place.
            </p>

            <div className="hero__actions">
              <Link className="btn btn--primary" to="/login">
                Login
              </Link>
            </div>
          </div>
        </section>

        <section className="infoCards">
          <div className="infoCard">
            <h3 className="infoCard__title">Experienced veterinarians</h3>
            <p className="infoCard__text">
              Our clinic team provides professional care, regular checkups,
              vaccinations, and treatment plans for your pets.
            </p>
          </div>

          <div className="infoCard">
            <h3 className="infoCard__title">Modern pet care</h3>
            <p className="infoCard__text">
              We focus on prevention, diagnostics, and comfortable treatment in
              a friendly clinic environment.
            </p>
          </div>

          <div className="infoCard">
            <h3 className="infoCard__title">Easy appointment management</h3>
            <p className="infoCard__text">
              Patients can create appointments, review them, and manage pet
              visits in a simple dashboard.
            </p>
          </div>
        </section>

        <section className="homeGrid">
          <div className="card">
            <h2 className="card__title">About our clinic</h2>
            <p className="homeText">
              Pet Clinic is focused on accessible and reliable veterinary care.
              We help pet owners keep track of visits, manage pet information,
              and stay organized with upcoming appointments.
            </p>
            <p className="homeText">
              Our goal is to make the experience simple both for patients and
              for administrators managing the clinic schedule.
            </p>
          </div>

          <div className="card">
            <h2 className="card__title">Working hours</h2>
            <div className="hoursList">
              <div className="hoursRow">
                <span>Monday - Friday</span>
                <span>08:00 - 18:00</span>
              </div>
              <div className="hoursRow">
                <span>Saturday</span>
                <span>09:00 - 14:00</span>
              </div>
              <div className="hoursRow">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>

            <div className="homeContactBox">
              <p className="homeContactTitle">Contact</p>
              <p className="homeText">Phone: +370 600 00000</p>
              <p className="homeText">Email: info@petclinic.com</p>
              <p className="homeText">Address: Vilnius, Lithuania</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;