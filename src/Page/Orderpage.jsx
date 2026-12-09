import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, Phone, UserRound } from "lucide-react";
import {
  FaFacebookMessenger,
  FaTelegramPlane,
  FaWhatsapp,
} from "react-icons/fa";
import products from "../Components/Groupproduct";

const telegramUrl = "https://t.me/+855313333031";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

//
function getOptions(product) {
  if (!product) return [];

  if (product.sizes?.length) {
    return product.sizes.map(({ size, price }) => ({
      size,
      price: Number(price),
    }));
  }

  if (product.price == null) return [];

  const price = Number(product.price);
  return Number.isFinite(price) ? [{ size: "Standard", price }] : [];
}

//

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const initialProduct =
    products.find((item) => String(item.id) === searchParams.get("product")) ||
    products.find((item) => getOptions(item).length > 0);

  const [productId, setProductId] = useState(String(initialProduct?.id ?? ""));
  const [size, setSize] = useState(
    searchParams.get("size") || getOptions(initialProduct)[0]?.size || "",
  );
  const [quantity, setQuantity] = useState(1);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [orderMessage, setOrderMessage] = useState("");
  const [channelLink, setChannelLink] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const product = products.find((item) => String(item.id) === productId);
  const options = getOptions(product);
  const selectedOption =
    options.find((option) => option.size === size) || options[0];
  const total = selectedOption ? selectedOption.price * quantity : 0;
  const purchasableProducts = products.filter(
    (item) => getOptions(item).length > 0,
  );

  function handleProductChange(event) {
    const nextProduct = products.find(
      (item) => String(item.id) === event.target.value,
    );
    setProductId(event.target.value);
    setSize(getOptions(nextProduct)[0]?.size || "");
  }

  function handleOrder(channel) {
    const form = document.querySelector("form");
    if (!form?.reportValidity()) return;
    if (!product || !selectedOption) return;

    //
    const message =
      channel === "telegram"
        ? [
            "🛒 NEW PRODUCT ORDER",
            "━━━━━━━━━━━━━━━━━━",
            "👤 CUSTOMER DETAILS",
            `Name: ${customer.name.trim()}`,
            `Phone: ${customer.phone.trim()}`,
            `Delivery address: ${customer.address.trim()}`,
            "",
            "📦 ORDER SUMMARY",
            `Product: ${product.name}`,
            `Size: ${selectedOption.size}`,
            `Quantity: ${quantity}`,
            `Unit price: ${formatPrice(selectedOption.price)}`,
            "━━━━━━━━━━━━━━━━━━",
            `💰 TOTAL: ${formatPrice(total)}`,
            "━━━━━━━━━━━━━━━━━━",
          ].join("\n")
        : [
            "NEW PRODUCT ORDER",
            `Customer name: ${customer.name.trim()}`,
            `Phone number: ${customer.phone.trim()}`,
            `Delivery address: ${customer.address.trim()}`,
            `Product: ${product.name}`,
            `Size: ${selectedOption.size}`,
            `Quantity: ${quantity}`,
            `Unit price: ${formatPrice(selectedOption.price)}`,
            `Total: ${formatPrice(total)}`,
          ].join("\n");
    //

    let shareUrl;
    let channelName;

    if (channel === "whatsapp") {
      shareUrl = new URL("https://wa.me/85577393886");
      shareUrl.searchParams.set("text", message);
      channelName = "WhatsApp";
    } else if (channel === "messenger") {
      shareUrl = new URL("https://m.me/SCW3ps");
      shareUrl.searchParams.set("text", message);
      channelName = "Messenger";
    } else {
      shareUrl = new URL(telegramUrl);
      shareUrl.searchParams.set("text", message);
      channelName = "Telegram";
    }

    setOrderMessage(message);
    setChannelLink(shareUrl.toString());
    setStatusMessage(
      channel === "telegram"
        ? "Telegram opened with your order details. Review the message and tap Send."
        : `${channelName} opened with your order details. Review and tap Send.`,
    );
    window.open(shareUrl.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
          Direct checkout
        </p>
        <h1 className="mt-3 text-4xl font-bold text-white">Place your order</h1>
        <p className="mt-3 text-sm text-gray-300">
          Enter your details and review your order before sending it through
          Telegram, WhatsApp, or Messenger.
        </p>
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="grid gap-8 rounded-3xl border border-white/10 bg-[#171719] p-6 md:grid-cols-2 md:p-10"
      >
        <div>
          <h2 className="text-xl font-semibold text-white">Customer details</h2>
          <p className="mt-1 text-sm text-gray-400">
            Add your contact information for delivery.
          </p>
          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="customer-name"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80"
              >
                <UserRound
                  size={16}
                  aria-hidden="true"
                  className="text-amber-400"
                />
                Customer name
              </label>
              <div className="relative">
                <UserRound
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  id="customer-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  required
                  value={customer.name}
                  onChange={(event) =>
                    setCustomer({ ...customer, name: event.target.value })
                  }
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-white/35 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="customer-phone"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80"
              >
                <Phone
                  size={16}
                  aria-hidden="true"
                  className="text-amber-400"
                />
                Phone number
              </label>
              <div className="relative">
                <Phone
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  id="customer-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  required
                  value={customer.phone}
                  onChange={(event) =>
                    setCustomer({ ...customer, phone: event.target.value })
                  }
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-white/35 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="delivery-address"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80"
              >
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="text-amber-400"
                />
                Delivery address
              </label>
              <div className="relative">
                <MapPin
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 text-white/40"
                />
                <textarea
                  id="delivery-address"
                  name="address"
                  autoComplete="street-address"
                  placeholder="Enter your delivery address"
                  required
                  rows={4}
                  value={customer.address}
                  onChange={(event) =>
                    setCustomer({ ...customer, address: event.target.value })
                  }
                  className="w-full resize-y rounded-xl border border-white/15 bg-white/5 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-white/35 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-5 md:p-6">
          <h2 className="text-xl font-semibold text-white">Order summary</h2>

          <div className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="order-product"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Product
              </label>
              <select
                id="order-product"
                value={productId}
                onChange={handleProductChange}
                className="w-full rounded-xl border border-white/15 bg-[#171719] px-4 py-3 text-white outline-none focus:border-amber-400"
              >
                {purchasableProducts.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {product?.sizes?.length > 0 && (
              <div>
                <label
                  htmlFor="order-size"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  Size
                </label>
                <select
                  id="order-size"
                  value={selectedOption?.size ?? ""}
                  onChange={(event) => setSize(event.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#171719] px-4 py-3 text-white outline-none focus:border-amber-400"
                >
                  {options.map((option) => (
                    <option key={option.size} value={option.size}>
                      {option.size} — {formatPrice(option.price)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="order-quantity"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Quantity
              </label>
              <input
                id="order-quantity"
                type="number"
                min="1"
                max="99"
                step="1"
                required
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="text-sm text-gray-300">Total</span>
            <span className="text-2xl font-bold text-amber-400">
              {formatPrice(total)}
            </span>
          </div>
          <Link
            to={product ? `/product/${product.id}` : "/product"}
            className="mt-4 block text-center text-sm text-gray-300 transition hover:text-amber-300"
          >
            Back to product details
          </Link>
        </div>

        <section
          className="md:col-span-2"
          aria-labelledby="order-channel-heading"
        >
          <h2
            id="order-channel-heading"
            className="text-xl font-semibold text-white"
          >
            Send your order
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="flex flex-col rounded-[22px] border border-white/15 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/30 text-2xl text-sky-400">
                  <FaTelegramPlane aria-hidden="true" />
                </div>
                <h3 className="font-bold text-white">Telegram</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-white/70">
                Open the business Telegram chat with your order details
                prefilled.
              </p>
              <button
                type="button"
                onClick={() => handleOrder("telegram")}
                disabled={!product || !selectedOption}
                className="mt-4 w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-gray-900 shadow-lg transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Order on Telegram
              </button>
            </div>

            <div className="flex flex-col rounded-[22px] border border-white/15 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/30 text-2xl text-green-400">
                  <FaWhatsapp aria-hidden="true" />
                </div>
                <h3 className="font-bold text-white">WhatsApp</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-white/70">
                Send your order directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => handleOrder("whatsapp")}
                disabled={!product || !selectedOption}
                className="mt-4 w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-gray-900 shadow-lg transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Order on WhatsApp
              </button>
            </div>

            <div className="flex flex-col rounded-[22px] border border-white/15 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/30 text-2xl text-sky-400">
                  <FaFacebookMessenger aria-hidden="true" />
                </div>
                <h3 className="font-bold text-white">Messenger</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-white/70">
                Continue the order in Facebook Messenger.
              </p>
              <button
                type="button"
                onClick={() => handleOrder("messenger")}
                disabled={!product || !selectedOption}
                className="mt-4 w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-gray-900 shadow-lg transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Order on Messenger
              </button>
            </div>
          </div>
          {statusMessage && (
            <div
              aria-live="polite"
              className="mt-5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-sm text-sky-100"
            >
              <p>{statusMessage}</p>
              {channelLink && (
                <a
                  href={channelLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-semibold underline"
                >
                  Open chat again
                </a>
              )}
              {orderMessage && (
                <textarea
                  aria-label="Order details"
                  readOnly
                  rows={8}
                  value={orderMessage}
                  onFocus={(event) => event.target.select()}
                  className="mt-3 w-full rounded-lg border border-white/15 bg-black/30 p-3 text-xs text-white"
                />
              )}
            </div>
          )}
        </section>
      </form>
    </section>
  );
}
