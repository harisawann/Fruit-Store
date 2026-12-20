import { Inbox } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Alert } from "@/components/common/alert";
import { Badge } from "@/components/common/badge";
import { Button, ButtonLink } from "@/components/common/button";
import { Card, CardBody, CardFooter, CardMedia } from "@/components/common/card";
import { Container } from "@/components/common/container";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { Reveal } from "@/components/common/reveal";
import { CardSkeleton, Skeleton } from "@/components/common/skeleton";
import { Spinner } from "@/components/common/spinner";
import { FormDemo } from "@/components/design-system/form-demo";
import { Swatches } from "@/components/design-system/swatches";
import { ToastDemo } from "@/components/design-system/toast-demo";
import { isLocale } from "@/i18n/config";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-5 border-t border-line pt-10">
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

/** Living style guide. Visible in development; hidden in production unless ENABLE_STYLEGUIDE=true. */
export default async function DesignSystemPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_STYLEGUIDE !== "true") notFound();

  return (
    <Container className="space-y-12 py-10">
      <header className="space-y-3">
        <h1>Design system</h1>
        <p className="max-w-2xl text-lg text-muted">
          Every building block of the storefront and admin. Switch language with the header button to check Urdu and right-to-left layout.
        </p>
      </header>

      <Block id="colours" title="Colours">
        <Swatches />
      </Block>

      <Block id="typography" title="Typography">
        <div className="space-y-4">
          <h1>Heading 1: Fresh fruit, picked today</h1>
          <h2>Heading 2: Seasonal favourites</h2>
          <h3>Heading 3: Sweet Chaunsa mangoes</h3>
          <h4>Heading 4: Product details</h4>
          <p>
            Body text. Our fruit is sourced from trusted growers and every batch is checked for quality before it reaches your door. Prices, stock and
            freshness are always confirmed by our system at checkout.
          </p>
          <p className="text-muted">Secondary text for captions, hints and supporting detail.</p>
          <div lang="ur" dir="rtl" className="rounded-xl border border-line bg-paper p-5">
            <h3>تازہ پھل، آج ہی توڑے گئے</h3>
            <p>
              ہمارا پھل قابلِ اعتماد کاشتکاروں سے حاصل کیا جاتا ہے اور آپ کے دروازے تک پہنچنے سے پہلے ہر کھیپ کا معیار جانچا جاتا ہے۔ قیمت اور اسٹاک کی تصدیق
              ہمیشہ چیک آؤٹ کے وقت کی جاتی ہے۔
            </p>
            <p className="text-muted">یہ ایک نمونہ ہے: اردو متن نستعلیق فونٹ میں دائیں سے بائیں دکھایا جاتا ہے۔</p>
          </div>
        </div>
      </Block>

      <Block id="buttons" title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="link">Link style</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <ButtonLink href="#colours" variant="outline">Link as button</ButtonLink>
        </div>
      </Block>

      <Block id="badges" title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge tone="fresh">Harvested Today</Badge>
          <Badge tone="brand">Seasonal</Badge>
          <Badge tone="warning">Only 3 left</Badge>
          <Badge tone="danger">Out of stock</Badge>
          <Badge>Fresh Stock</Badge>
        </div>
      </Block>

      <Block id="cards" title="Cards">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <Reveal key={n} delay={n * 0.05}>
              <Card interactive>
                <CardMedia className="grid place-items-center bg-brand-soft text-forest">
                  <Inbox className="size-10" aria-hidden="true" />
                </CardMedia>
                <CardBody>
                  <Badge tone="fresh">Harvested Today</Badge>
                  <h3 className="font-sans text-lg">Sample product {n}</h3>
                  <p className="text-sm text-muted">Short description of the fruit goes here.</p>
                </CardBody>
                <CardFooter>
                  <p className="font-semibold">Rs 450 <span className="text-sm font-normal text-muted">/ kg</span></p>
                  <Button size="sm">Add to cart</Button>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </Block>

      <Block id="forms" title="Forms (React Hook Form + Zod)">
        <p className="max-w-2xl text-muted">Submit empty to see validation messages. They are translated and announced to screen readers.</p>
        <FormDemo />
      </Block>

      <Block id="feedback" title="Feedback and states">
        <div className="grid gap-3 md:grid-cols-2">
          <Alert tone="info" title="Delivery info">Orders placed before noon are delivered the same day.</Alert>
          <Alert tone="success" title="Order placed">We emailed your confirmation.</Alert>
          <Alert tone="warning" title="Low stock">Only a few kilograms remain.</Alert>
          <Alert tone="danger" title="Payment failed">Please try another payment method.</Alert>
        </div>
        <ToastDemo />
        <div className="flex items-center gap-4">
          <Spinner />
          <Skeleton className="h-6 w-48" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Card><EmptyState title="Your cart is empty" description="Add some fresh fruit to get started." action={<Button>Start shopping</Button>} /></Card>
          <Card><ErrorState title="Something went wrong" description="We could not load your orders." action={<Button variant="outline">Try again</Button>} /></Card>
        </div>
      </Block>
    </Container>
  );
}
