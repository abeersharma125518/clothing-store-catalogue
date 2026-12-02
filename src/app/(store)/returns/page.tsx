import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/content/PolicyLayout";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Returns & exchanges",
  description:
    "Kairo accepts returns within 14 days of delivery. Read the condition, refund timeline and how to start a return.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <PolicyLayout
      eyebrow="Help"
      title="Returns & exchanges."
      description="Changed your mind? You have 14 days. Here is exactly how returns work, what we can accept, and when your refund lands."
      updated="2 December 2026"
      sections={[
        {
          id: "window",
          title: "The 14-day window",
          content: (
            <>
              <p>
                You can return any unworn piece within <strong>14 days of delivery</strong>{" "}
                for a refund or exchange. The count starts on the day the courier
                marks your parcel as delivered.
              </p>
              <p>
                Returns are free for the first item in each order. Additional items
                in the same return may incur a courier charge, which we will always
                confirm before collection.
              </p>
            </>
          ),
        },
        {
          id: "condition",
          title: "Condition of the piece",
          content: (
            <>
              <p>To be accepted, a return must meet all of the following:</p>
              <ul>
                <li>The piece is unworn, unwashed and free of marks or odour.</li>
                <li>All original tags and packaging are attached and included.</li>
                <li>The return is initiated within 14 days of delivery.</li>
              </ul>
              <p>
                We check every return by hand. If a piece does not meet these
                conditions, we will contact you before sending it back.
              </p>
            </>
          ),
        },
        {
          id: "start",
          title: "How to start a return",
          content: (
            <>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  Email <a href={`mailto:${brand.email}`}>{brand.email}</a> with
                  your order number and the piece you would like to return.
                </li>
                <li>
                  We reply within one business day with a return authorisation and
                  a pickup window.
                </li>
                <li>
                  Pack the piece in its original packaging, attach the return
                  label, and hand it to the courier.
                </li>
                <li>
                  We inspect the return on arrival and confirm your refund or
                  exchange by email.
                </li>
              </ol>
              <p>
                You can also start the conversation from{" "}
                <Link href="/contact">the contact page</Link> — choose “Returns &
                exchanges” as the topic.
              </p>
            </>
          ),
        },
        {
          id: "refunds",
          title: "Refunds",
          content: (
            <>
              <p>
                Refunds are issued to the original payment method — or, for cash on
                delivery orders, to a bank account or UPI ID you provide.
              </p>
              <p>
                Once your return passes inspection, please allow{" "}
                <strong>5–7 business days</strong> for the refund to appear. Your
                bank may need another 2–3 days to post it to your statement.
              </p>
              <p>
                Original shipping charges are non-refundable unless the piece was
                faulty or incorrect. The cash-on-delivery handling fee is also
                non-refundable.
              </p>
            </>
          ),
        },
        {
          id: "exchanges",
          title: "Exchanges",
          content: (
            <>
              <p>
                Need a different size or colour? Email the studio with your order
                number and the variant you would like. We will reserve it if it is
                in stock and arrange a free exchange for the first item.
              </p>
              <p>
                We do not hold exchange stock without a confirmed return pickup. If
                the size you need has sold out, we will offer a refund or store
                credit instead.
              </p>
            </>
          ),
        },
        {
          id: "non-returnable",
          title: "What cannot be returned",
          content: (
            <>
              <p>For hygiene and handling reasons, we cannot accept:</p>
              <ul>
                <li>Accessories such as caps, socks, bags and jewellery.</li>
                <li>Pieces marked final sale or purchased during a sample sale.</li>
                <li>Any item that has been altered, washed or worn.</li>
              </ul>
              <p>
                If you believe a piece is faulty, contact us even if it falls into
                one of these categories — we will always find a fair solution.
              </p>
            </>
          ),
        },
        {
          id: "return-shipping",
          title: "Return shipping",
          content: (
            <>
              <p>
                Use the prepaid label we send with your return authorisation. Do
                not ship a return before receiving that authorisation — parcels
                without one cannot be matched to your order.
              </p>
              <p>
                Keep the courier receipt until your refund is confirmed. If a
                return is lost in transit, the receipt is the fastest way for us to
                trace it.
              </p>
            </>
          ),
        },
      ]}
      footer={
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-muted">Need a hand?</p>
            <p className="mt-2 font-display text-2xl leading-snug">
              We will walk you through it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="secondary" arrow>
              Start a return
            </Button>
            <Button href="/shipping" variant="ghost">
              Shipping info
            </Button>
          </div>
        </div>
      }
    />
  );
}
