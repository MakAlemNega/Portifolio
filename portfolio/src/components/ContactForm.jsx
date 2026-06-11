function ContactForm() {
  return (
    <section className="pb-20">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h2 className="mb-8 text-3xl font-bold">Send Me a Message</h2>

        <form className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Name
            </label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Email
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="your@email.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Tell me about your project or opportunity..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-sky-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-sky-500 px-8 py-3 font-medium transition hover:bg-sky-600"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
