import Link from "next/link";
import { buttonStyles } from "./button";

/** 보여줄 내용이 없을 때 이유와 갈 곳을 알려준다. */
export function MessagePage({
  title,
  description,
  href,
  linkLabel,
}: {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="flex flex-col items-center gap-6 pt-20 text-center">
      <h1 className="text-heading-3 sm:text-heading-2">{title}</h1>
      <p className="text-body-m text-body">{description}</p>
      <Link href={href} className={buttonStyles("primary", "l")}>
        {linkLabel}
      </Link>
    </div>
  );
}
