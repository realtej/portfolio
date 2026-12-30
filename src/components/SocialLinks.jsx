import { GithubIcon, InstagramIcon, LinkedinIcon, MailIcon } from './Icons';

const SOCIAL_ITEMS = [
  {
    label: 'GitHub',
    href: 'https://github.com/realtej',
    icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sarthakbhujbal',
    icon: LinkedinIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tej_theysay',
    icon: InstagramIcon,
  },
  {
    label: 'Email',
    href: 'mailto:sarthakbhujbal@gmail.com',
    icon: MailIcon,
  },
];

export function SocialLinks() {
  return (
    <div className="social-links" aria-label="Social Links">
      {SOCIAL_ITEMS.map(({ label, href, icon: Icon }) => {
        const isExternal = href.startsWith('http');
        return (
          <a
            key={label}
            href={href}
            className="social-link"
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
          >
            <Icon size={15} />
            <span>{label}</span>
          </a>
        );
      })}
    </div>
  );
}
