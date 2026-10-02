import Link from "next/link";
import Icon from "./Icons";
import type { Service } from "@/data/services";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href="/contact"
      className="service-card"
      data-reveal
      style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}
    >
      <span className="service-card__icon">
        <Icon name={service.icon} size={24} />
      </span>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__text">{service.description}</p>
      <span className="service-card__go" aria-hidden="true">
        <Icon name="arrow" size={14} />
      </span>
    </Link>
  );
}
