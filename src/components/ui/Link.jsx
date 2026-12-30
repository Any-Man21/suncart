"use client";
import NextLink from "next/link";
import { useRouter } from "next/navigation";

/** Loads the next page when someone shows interest, not for every link on screen. */
export default function Link({ href, ...props }) {
  const router = useRouter();
  const warm = () => {
    if (href.startsWith("/")) router.prefetch(href);
  };
  return <NextLink href={href} prefetch={false} onPointerEnter={warm} onFocus={warm} onTouchStart={warm} {...props} />;
}
