import { cn } from "@/lib/utils"

export function Logo({
  variant = "color",
  className,
}: {
  variant?: "color" | "onNavy"
  className?: string
}) {
  if (variant === "onNavy") {
    return (
      <picture>
        <source srcSet="/images/logo-on-navy.webp" type="image/webp" />
        <img
          src="/images/logo-on-navy.png"
          alt="Hurd & Co."
          width={1200}
          height={396}
          className={cn(
          "aspect-[100/33] h-9 w-auto max-w-[46vw] object-contain sm:h-14 sm:max-w-none",
          className,
        )}
        />
      </picture>
    )
  }

  return (
    <picture>
      <source srcSet="/images/logo-full.webp" type="image/webp" />
      <img
        src="/images/logo-full.png"
        alt="Hurd & Co."
        width={1200}
        height={396}
        className={cn(
          "aspect-[100/33] h-9 w-auto max-w-[46vw] object-contain sm:h-14 sm:max-w-none",
          className,
        )}
      />
    </picture>
  )
}
