import {
  FaTelegramPlane,
  FaWhatsapp,
  FaFacebookMessenger,
  FaClock,
  FaCommentDots,
} from "react-icons/fa";

// declare array object to store method contact
const contacts = [
  {
    title: "Telegram Direct",
    description: "ទំនាក់ទំនងផ្ទាល់ និងការកម្ម៉ង់បានរហ័ស",
    detail: "ឆ្លើយតបរហ័ស និងងាយស្រួល",
    status: "Online",
    icon: <FaTelegramPlane />,
    color: "text-sky-400",
    iconBg: "bg-[#37474f]",
    link: "https://t.me/+855313333031",
    button: "Chat & Order on Telegram",
  },
  {
    title: "WhatsApp Official",
    description: "ទំនាក់ទំនងផ្ទាល់ និងការកម្ម៉ង់ផលិតផល",
    detail: "+855 (031 3333 031)",
    status: "Fast Reply",
    icon: <FaWhatsapp />,
    color: "text-green-400",
    iconBg: "bg-[#713416]",
    link: "https://wa.me/qr/AXS64CN5QUSPH1",
    button: "Order via WhatsApp",
  },
  {
    title: "FB Messenger",
    description: "ប្រឹក្សា និងសាកសួរព័ត៌មាន",
    detail: "ឆ្លើយសំណួរ និងការកម្ម៉ង់",
    status: "Active",
    icon: <FaFacebookMessenger />,
    color: "text-sky-400",
    iconBg: "bg-[#37474f]",
    link: "https://www.facebook.com/SCW3ps/",
    button: "Chat on Messenger",
  },
];

function ContactOptions() {
  return (
    <main className="min-h-screen bg-[#e94b0b] px-5 py-16 md:py-20">
      {/* Header */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">
          <span className="h-2 w-2 rounded-full bg-green-400"></span>
          Direct Bee Farm Support & Instant Ordering
        </div>

        <h1 className="mt-5 text-4xl font-['Kantumruy_Pro'] font-black leading-tight text-black md:text-5xl">
          សូមអរគុណ
        </h1>

        <h2 className="mt-2 text-sm font-['Kantumruy_Pro'] font-bold leading-relaxed text-black md:text-3xl">
          ចំពោះការចាប់អារម្មណ៍របស់លោកអ្នក
          <br />
          ជាមួយផលិតផលរបស់យើង
        </h2>

        <p className="mt-6 text-base text-sm font-['Kantumruy_Pro'] leading-8 text-black md:text-lg">
          លោកអ្នកអាចធ្វើការទំនាក់ទំនង ដើម្បីទទួលបានព័ត៌មានបន្ថែម
        </p>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
        {contacts.map((item, index) => (
          <div
            key={index}
            className="rounded-[22px] border border-white/20 bg-white/10 p-6 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:bg-white/15"
          >
            {/* Icon and Status */}
            <div className="flex items-center justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg} text-2xl ${item.color} shadow-md`}
              >
                {item.icon}
              </div>

              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium text-white">
                <span className="mr-1 text-green-400">●</span>
                {item.status}
              </span>
            </div>

            {/* Information */}
            <div className="mt-5">
              <h3 className="text-lg font-bold text-white">{item.title}</h3>

              <p className="mt-1 text-xs leading-6 text-white/70">
                {item.description}
              </p>

              <p className="mt-3 flex items-center gap-2 text-xs text-white/80">
                {index === 0 && <FaClock className="text-orange-200" />}
                {index === 1 && <FaWhatsapp className="text-green-300" />}
                {index === 2 && <FaCommentDots className="text-blue-200" />}
                {item.detail}
              </p>
            </div>

            {/* Action Button */}
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-center text-xs font-bold text-gray-800 shadow-lg transition duration-300 hover:bg-gray-100 hover:shadow-xl"
            >
              {item.button}
              <span className="text-base">→</span>
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}

export default ContactOptions;
