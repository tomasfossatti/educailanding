import { Button } from "./Button";
import { Section } from "./Section";

type ClosingProps = {
  id: string;
  title: string;
  text: string;
  href: string;
  cta: string;
};

/** Cierre de página: panel verde con la decisión que pedimos y una sola acción. */
export function Closing({ id, title, text, href, cta }: ClosingProps) {
  return (
    <Section closing labelledBy={id}>
      <div className="closing">
        <div className="grid">
          <h2 id={id} className="closing__title d-7">
            {title}
          </h2>
          <div className="d-from-8 closing__body">
            <p className="closing__text">{text}</p>
            <div className="actions">
              <Button href={href} size="large">
                {cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
