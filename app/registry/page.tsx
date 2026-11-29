import { Navigation } from "../components/Navigation";

const REGISTRIES = [
  {
    name: "Park Seven Registry",
    href: "https://www.theparkseven.com/registry.cfm/61489/Ehrman_Busker/March-06-2027",
    logo: {
      src: "/images/registry/park-seven.png",
      width: 776,
      height: 976,
      mark: true,
    },
  },
  {
    name: "Crate & Barrel Registry",
    href: "https://www.crateandbarrel.com/gift-registry/eleanor-ehrman-and-ryan-busker/r7674177",
    logo: {
      src: "/images/registry/crate-and-barrel.svg",
      width: 1413,
      height: 202,
      mark: false,
    },
  },
  {
    name: "Amazon Registry",
    href: "https://www.amazon.com/wedding/guest-view/1OXIGTXCJKBK5",
    logo: {
      src: "/images/registry/amazon.svg",
      width: 1507,
      height: 505,
      mark: false,
    },
  },
] as const;

export default function RegistryPage() {
  return (
    <>
      <Navigation />
      <main className="content-page">
        <div className="content-container content-container--registry">
          <header className="registry-header">
            <h1>Registry</h1>
          </header>
          <ul className="registry-list">
            {REGISTRIES.map((registry) => (
              <li key={registry.href}>
                <a
                  className="registry-card"
                  href={registry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    className={
                      registry.logo.mark
                        ? "registry-logo registry-logo--mark"
                        : "registry-logo"
                    }
                  >
                    <img
                      src={registry.logo.src}
                      alt=""
                      width={registry.logo.width}
                      height={registry.logo.height}
                      decoding="async"
                    />
                  </span>
                  <span className="registry-label">{registry.name}</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
