export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex justify-center items-center px-6 py-20"
    >
      <div className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl shadow-glow w-full max-w-lg">
        <h2 className="text-3xl font-bold mb-6 text-electric text-center">
          Contact
        </h2>

        <form className="space-y-4">
          <input
            required
            placeholder="Name"
            className="w-full p-3 rounded bg-black/20 outline-none"
          />
          <input
            required
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-black/20 outline-none"
          />
          <textarea
            required
            placeholder="Message"
            className="w-full p-3 rounded bg-black/20 h-32 outline-none"
          />

          <button className="w-full p-3 bg-electric rounded font-bold hover:bg-primary transition">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
