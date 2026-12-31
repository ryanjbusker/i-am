import { Navigation } from "../components/Navigation";

type Location = {
  label?: string;
  street: string;
  city: string;
  phone: string;
};

type Place = {
  name: string;
  locations: Location[];
  href?: string;
  tagline?: string;
  orders?: string[];
};

const HOTELS: Place[] = [
  {
    name: "Omni Corpus Christi Hotel",
    locations: [
      { street: "900 N Shoreline Blvd", city: "Corpus Christi, TX 78401, USA", phone: "(361) 887-1600" },
    ],
    href: "https://bookings.omnihotels.com/event/corpus-christi/eleanor-and-ryan-wedding",
  },
  {
    name: "Residence Inn by Marriott Corpus Christi Downtown",
    locations: [
      { street: "309 S Shoreline Blvd", city: "Corpus Christi, TX 78401, USA", phone: "(361) 904-0090" },
    ],
    href: "https://www.marriott.com/event-reservations/reservation-link.mi?id=1798667720020&key=GRP&app=resvlink&_branch_match_id=1571223524282192124&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXTywo0MtNLCrKzC8p0UvOz9UvSi0uy0wtN7LPTLE1NLe0MDMzNzcyMDAyUMtOrbR1DwpQSywosAWpysnMy1arK0pNSy0qysxLj08qyi8vTi2ydc4oys9NBQA%2BYs8TYQAAAA%3D%3D",
  },
];

const MEALS: { title: string; id: string; places: Place[] }[] = [
  {
    title: "Breakfast",
    id: "breakfast",
    places: [
      {
        name: "Linda's Restaurant",
        locations: [
          { street: "4033 Gollihar Rd", city: "Corpus Christi, TX 78411, USA", phone: "(361) 852-0040" },
        ],
        href: "https://lindasrestaurant.us/",
        tagline: "Busker's Favorite Dive Breakfast!",
        orders: [
          "Eleanor's: Two sausage, egg, and cheese tacos.",
          "Ryan's: Bacon, egg, and potato.",
        ],
      },
      {
        name: "Hi-Ho Restaurant",
        locations: [
          { street: "3703 Morgan Ave", city: "Corpus Christi, TX 78405, USA", phone: "(361) 888-4992" },
        ],
        tagline: "Ehrman's Favorite Dive Breakfast!",
        orders: [
          "Eleanor's: Two sausage, egg, and cheese tacos.",
          "Ryan's: Bacon, egg, and potato.",
        ],
      },
      {
        name: "Central Kitchen",
        locations: [
          { street: "320 C Lomax St", city: "Corpus Christi, TX 78401, USA", phone: "(361) 887-6833" },
        ],
        href: "https://centralkitchencc.com/",
      },
      {
        name: "Lucy's Snackbar",
        locations: [
          { street: "312 N Chaparral St, Ste A", city: "Corpus Christi, TX 78401, USA", phone: "(361) 299-5040" },
        ],
        href: "https://www.lucyssnackbar.com/",
      },
    ],
  },
  {
    title: "Lunch",
    id: "lunch",
    places: [
      {
        name: "Hester's Cafe",
        locations: [
          { label: "6 Points", street: "1714 S Alameda St", city: "Corpus Christi, TX 78404, USA", phone: "(361) 885-0558" },
          { label: "Lamar Park", street: "3812 S Alameda St", city: "Corpus Christi, TX 78411, USA", phone: "(361) 855-1892" },
        ],
        href: "https://hesterscafe.com/",
        tagline: "Corpus Classic!",
        orders: [
          "Anything on the menu!",
        ],
      },
      {
        name: "Executive Surf Club",
        locations: [
          { street: "306 N Chaparral St", city: "Corpus Christi, TX 78401, USA", phone: "(361) 884-7873" },
        ],
        href: "https://www.executivesurfclub.com/",
      },
      {
        name: "Water Street Oyster Bar",
        locations: [
          { street: "309 N Water St", city: "Corpus Christi, TX 78401, USA", phone: "(361) 881-9448" },
        ],
        href: "https://waterstreetoysterbar.com/",
      },
      {
        name: "Harrison's Landing",
        locations: [
          { street: "108 Peoples St T-Head", city: "Corpus Christi, TX 78401, USA", phone: "(361) 881-8503" },
        ],
        href: "https://harrisonslanding.net/",
      },
    ],
  },
  {
    title: "Dinner",
    id: "dinner",
    places: [
      {
        name: "Luciano's",
        locations: [
          { street: "1821 S Alameda St", city: "Corpus Christi, TX 78404, USA", phone: "(361) 882-3191" },
        ],
        href: "https://www.lucianositalian.com/",
        orders: [
          "Eleanor's: Lasagna or Chicken alfredo.",
          "Ryan's: Pork Chops.",
        ],
      },
      {
        name: "B&J's Pizza",
        locations: [
          { label: "The Original", street: "6335 S Padre Island Dr", city: "Corpus Christi, TX 78412, USA", phone: "(361) 992-6671" },
          { label: "The Brewpub", street: "6662 S Staples St", city: "Corpus Christi, TX 78413, USA", phone: "(361) 985-6474" },
        ],
        href: "https://bandjspizza.com/",
        orders: [
          "Ryan: Eat a whole large pizza of your choosing.",
        ],
      },
      {
        name: "Gallery 41 Water's Edge Grill",
        locations: [
          { street: "100 N Shoreline Blvd", city: "Corpus Christi, TX 78401, USA", phone: "(361) 445-4141" },
        ],
        href: "https://www.gallery41cc.com/",
      },
    ],
  },
];

function PlaceList({ places, hotel = false }: { places: Place[]; hotel?: boolean }) {
  const Name = hotel ? "h3" : "h4";
  return (
    <ul className="travel-grid">
      {places.map((place) => {
        const hasNotes = Boolean(place.tagline || place.orders?.length);
        return (
          <li className="travel-item" key={place.name}>
            <article className="travel-card">
              <p className="travel-card-label">{hotel ? "Hotel" : "Dining"}</p>
              <Name className="travel-card-name">{place.name}</Name>
              <div className="travel-card-locations">
                {place.locations.map((location) => (
                  <address className="travel-card-contact" key={location.street}>
                    {location.label && (
                      <span className="travel-card-location-label">{location.label}</span>
                    )}
                    <span>{`${location.street},`}</span>{" "}
                    <span>{location.city}</span>
                    <span className="travel-card-phone">{location.phone}</span>
                  </address>
                ))}
              </div>
              {place.href && (
                <div className="travel-card-action">
                  <a
                    className="travel-card-button"
                    href={place.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {hotel ? "Book in our block" : "Website"}
                    <span className="visually-hidden">
                      {" "}for {place.name} (opens in a new tab)
                    </span>
                  </a>
                </div>
              )}
            </article>
            {hasNotes && (
              <div className="travel-notes">
                {place.tagline && (
                  <p className="travel-notes-tagline">&quot;{place.tagline}&quot;</p>
                )}
                {place.orders?.map((order) => (
                  <p key={order}>{order}</p>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function TravelPage() {
  return (
    <>
      <Navigation />
      <main className="content-page travel-page">
        <div className="travel-container">
          <header className="travel-header">
            <h1>Travel</h1>
            <p>
              A few places to stay and some of our favorite spots to eat while you&apos;re in Corpus Christi.
            </p>
          </header>

          <section className="travel-section" aria-labelledby="hotel-blocks">
            <h2 id="hotel-blocks" className="travel-section-title">Hotel blocks</h2>
            <PlaceList places={HOTELS} hotel />
          </section>

          <section className="travel-section" aria-labelledby="taste-of-our-home">
            <h2 id="taste-of-our-home" className="travel-section-title">Taste of Our Home</h2>
            {MEALS.map((meal) => (
              <section className="travel-meal" key={meal.id} aria-labelledby={meal.id}>
                <h3 id={meal.id} className="travel-meal-title">{meal.title}</h3>
                <PlaceList places={meal.places} />
              </section>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
