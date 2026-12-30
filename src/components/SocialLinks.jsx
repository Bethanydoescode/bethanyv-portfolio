import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { links } from "../data/portfolio";

const socials = [
  { label: "GitHub", href: links.github, icon: faGithub },
  { label: "LinkedIn", href: links.linkedin, icon: faLinkedin },
];

export const SocialLinks = () => (
  <div className="flex">
    {socials.map(({ label, href, icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        className="grid size-11 place-items-center text-xl text-muted transition-colors hover:text-pink"
      >
        <FontAwesomeIcon icon={icon} />
      </a>
    ))}
  </div>
);
